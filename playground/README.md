# SeeQL DB Playground

Mỗi tài khoản đăng nhập có một phiên SQLite mặc định 60 phút kể từ khi sandbox sẵn sàng. Việc mở lại trang hoặc reset dữ liệu không gia hạn phiên. Dữ liệu nằm trong tmpfs, mất khi container bị xóa hoặc Docker host khởi động lại. Xuất file .db trước khi kết thúc phiên.

## Chạy thử trên Linux

Cần Docker Engine hỗ trợ API 1.48 và volume subpath. Dùng Docker Compose tại thư mục gốc, cùng project với Redis và backend SeeQL. Nếu hai dịch vụ này đang chạy, có thể chỉ khởi động phần Playground.

```sh
docker compose build playground-sandbox playground-service playground-broker
docker compose up -d --no-deps playground-sandbox
docker compose up -d --no-deps playground-broker playground-service
cd frontend
VITE_BACKEND_TARGET=http://127.0.0.1:18081 npm run dev -- --host 127.0.0.1
```

Điều chỉnh VITE_BACKEND_TARGET theo cổng backend hiện tại. Vite chuyển tiếp API và WebSocket đến 127.0.0.1:18083. Đăng nhập và mở /playground. Với bản triển khai Compose, build lại frontend và nạp lại cấu hình gateway. Container playground-sandbox chạy lệnh check rồi thoát thành công là bình thường. Broker dùng image này để tạo các phiên riêng.

## Vòng đời

- API xác thực qua /api/users/me. Redis giữ chỗ theo ID người dùng và phát vé WebSocket một lần, hiệu lực 20 giây. Vé được gửi trong frame đầu tiên.
- Broker nội bộ chạy không có mạng và nhận lệnh tạo, xóa qua Unix socket. Chỉ broker có Docker socket. Quyền này tương đương quyền quản trị host, cần đặt trên máy chạy sandbox riêng trước khi mở rộng ra môi trường công cộng.
- Mỗi sandbox chỉ thấy thư mục socket của mình. SQLite giữ một kết nối xuyên suốt phiên, kể cả sau khi đóng tab. Các tab cùng dùng một giao dịch. COMMIT hoặc ROLLBACK trước khi xuất file.
- SQL chạy tuần tự, mặc định autocommit từng câu. Nếu một câu lỗi, các câu trước đó có thể đã được lưu. Sau khi mất kết nối cần kiểm tra lại trạng thái trước khi chạy tiếp. Không tự gửi lại câu lệnh.
- Giới hạn mặc định gồm 10 sandbox trên một host, 128 MiB RAM và 0,25 CPU mỗi sandbox, database 50 MiB, 10 giây và 100 câu mỗi lần chạy. Kết quả tối đa 1.000 dòng mỗi câu và 5 MB mỗi lần. Tệp SQL tối đa 900 KB được mở trong tab để xem trước khi chạy.
- Redis hết hạn khóa theo thời điểm sẵn sàng. Sandbox tự thoát khi hết thời hạn. Docker AutoRemove dọn container và broker quét thư mục socket mỗi 30 giây. Các container động nằm ngoài Compose. Khi bảo trì hãy kết thúc các phiên trước khi gỡ stack.
- Hiện hỗ trợ một host, một API process và một broker. Chưa hỗ trợ khôi phục khi host chết, replay kết quả, hoặc nhiều host.

## Cấu hình đa hệ quản trị (engines.json)

Danh sách engine, giới hạn tài nguyên mặc định/biên (`limits`, `limitsBounds`), cấu hình container (`runtime`: `image`, `cmd`, `user`, `pidsLimit`, `tmpfs`, `startupTimeoutSec`) và capability (`export`, `diagram`, `reset`, `cancel`) được khai báo tập trung tại `playground/service/engines.json`.

- Mặc định chỉ bật `sqlite`; `postgres` (đã có sandbox tại `playground/sandboxes/postgres/`) và `mysql` (khung cấu hình) mặc định đặt `enabled: false`.
- Có thể ghi đè danh sách engine bật qua biến môi trường `PLAYGROUND_ENABLED_ENGINES` (ví dụ `sqlite,postgres`), engine mặc định qua `PLAYGROUND_DEFAULT_ENGINE`, hoặc đường dẫn file qua `PLAYGROUND_ENGINES_FILE`.
- Để bật thêm PostgreSQL 16 với Docker Compose:

```sh
docker compose --profile postgres build playground-postgres
docker compose --profile postgres up -d --no-deps playground-postgres
PLAYGROUND_ENABLED_ENGINES=sqlite,postgres docker compose up -d --no-deps playground-broker playground-service
```

- Admin cập nhật giới hạn theo engine qua `PUT /admin/settings/{engine_id}` (endpoint `PUT /admin/settings` cũ vẫn tương thích ngược cho engine mặc định).
- Giao thức sandbox tách tường minh các thao tác `schema`, `foreign_keys`, `execute`, `reset`, `export`, `cancel`, `extend`.

## Kiểm thử

Chạy tests/smoke.py trong môi trường có httpx và websockets. Dùng tài khoản thử không có phiên hoạt động, đặt TEST_TOKEN và tùy chọn OTHER_TOKEN của tài khoản thứ hai trong môi trường. PLAYGROUND_URL mặc định là http://localhost:8000 trong container, hoặc dùng http://127.0.0.1:18083 từ host.

```sh
docker compose exec -T -e TEST_TOKEN -e OTHER_TOKEN playground-service python - < playground/service/tests/smoke.py
```

## Quản trị

Tại /admin/playground, admin có thể xem thống kê Docker và các phiên trong Redis, dừng phiên hoặc gia hạn mỗi lần 30 phút (tổng tối đa 24 giờ). Các phiên tạo trước khi cập nhật sandbox giữ thời hạn cũ. Thay đổi giới hạn áp dụng khi tạo phiên mới. Giảm sức chứa không dừng các phiên hiện có.

API kiểm tra vai trò qua /api/users/me. WebSocket quản trị dùng vé riêng một lần, yêu cầu xác thực lại sau mỗi phút. Redis giữ 500 thao tác quản trị gần nhất và cấu hình. Nhật ký không chứa câu SQL. CPU tính theo phần trăm một lõi. Khi chưa có số đo, giao diện hiển thị dấu gạch ngang.

Chạy tests/admin.py trên stack thử nghiệm riêng, trống, với TEST_TOKEN của học viên và ADMIN_TOKEN của quản trị viên. Bài kiểm thử thay đổi cấu hình và đặt lại mặc định khi kết thúc.

## Kiểm thử tải và trường hợp biên

Trên máy thử có Docker và hai image Playground đã build từ mã cần đo, chạy từ thư mục gốc dự án.

```sh
bash playground/service/tests/load.sh
```

Script tạo network nội bộ, Redis, broker và volume riêng. Các phiên dùng image seeql-playground-sandbox:local. Broker cần Docker socket. Script không mở cổng, dùng tài khoản giả lập và gọi thẳng Playground Service. Khi thoát, script xóa tài nguyên của lượt thử. Nên chạy trên máy thử vì vẫn dùng chung CPU, RAM và Docker daemon của host.

- Thử 12 yêu cầu tạo phiên cho cùng tài khoản và 15 tài khoản đồng thời với sức chứa mặc định 10. Độ trễ khởi tạo đo từ lúc gửi POST tới khi nhận schema qua WebSocket, chỉ tính phiên thành công.
- Chạy 100 lần đếm đơn hàng trên mỗi kết nối ở mức 1, 5, 10 kết nối. Sau đó chạy 20 truy vấn đệ quy hữu hạn mỗi kết nối với 10 kết nối. Mỗi kết nối chờ kết quả xong mới gửi truy vấn tiếp. Độ trễ tính từ lúc gửi SQL tới sự kiện cuối cùng, tính bằng mili giây.
- Kiểm tra giới hạn kết quả và số câu lệnh, quyền truy cập, hai kết nối cùng phiên, ngắt kết nối khi đang chạy, timeout đồng thời, ba kết nối quản trị, gia hạn và dừng phiên, tạo lại và dọn socket.

Đây là phép đo tải ngắn. Kết quả phụ thuộc máy và tải nền, chưa bao gồm gateway, đăng nhập thực hoặc quá trình chờ hết TTL.
