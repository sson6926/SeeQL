# SeeQL DB Playground

Mỗi tài khoản đăng nhập có một phiên SQLite tối đa 60 phút kể từ khi sandbox sẵn sàng. Việc mở lại trang hoặc reset dữ liệu không gia hạn phiên. Dữ liệu nằm trong tmpfs, mất khi container bị xóa hoặc Docker host khởi động lại. Xuất file .db trước khi kết thúc phiên.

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
- Redis hết hạn khóa theo thời điểm sẵn sàng. Sandbox tự thoát sau một giờ. Docker AutoRemove dọn container và broker quét thư mục socket mỗi 30 giây. Các container động nằm ngoài Compose. Khi bảo trì hãy kết thúc các phiên trước khi gỡ stack.
- Hiện hỗ trợ một host, một API process và một broker. Chưa hỗ trợ khôi phục khi host chết, replay kết quả, hoặc nhiều host.

## Kiểm thử

Chạy tests/smoke.py trong môi trường có httpx và websockets. Dùng tài khoản thử không có phiên hoạt động, đặt TEST_TOKEN và tùy chọn OTHER_TOKEN của tài khoản thứ hai trong môi trường. PLAYGROUND_URL mặc định là http://localhost:8000 trong container, hoặc dùng http://127.0.0.1:18083 từ host.

```sh
docker compose exec -T -e TEST_TOKEN -e OTHER_TOKEN playground-service python - < playground-service/tests/smoke.py
```
