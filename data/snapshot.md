# Snapshot dữ liệu SeeQL

`snapshot.py` đóng gói database ứng dụng MySQL và toàn bộ volume MinIO vào một file `.tar.gz`. Snapshot giữ cả phiên bản đối tượng và metadata MinIO. Chạy trên Linux với Python 3 và Docker Compose. Script đọc được cả file snapshot từ bản Bash trước đây.

## Export

Chạy từ thư mục gốc repo. Dừng các tác vụ seed hoặc tiến trình khác đang ghi vào MySQL hay MinIO trước khi export.

```bash
export COMPOSE_PROJECT_NAME=seeql
docker compose stop backend judge-worker-mysql judge-worker-mssql minio
docker compose up -d --no-recreate --wait mysql
python3 data/snapshot.py export /tmp/seeql-snapshot.tar.gz
docker compose up -d --no-recreate --wait minio
docker compose start backend judge-worker-mysql judge-worker-mssql
```

Snapshot chứa dữ liệu người dùng và metadata MinIO. Lưu hoặc chuyển file qua nơi chỉ người được cấp quyền có thể truy cập.

## Import

Import thay thế toàn bộ database ứng dụng và volume MinIO của project đích. Chỉ import snapshot từ nguồn tin cậy. Dùng cùng tên database và cùng phiên bản MySQL, MinIO với môi trường nguồn. Đợi các job chấm đang xử lý hoàn tất trước khi dừng dịch vụ và export một snapshot của dữ liệu đích nếu cần giữ lại.

```bash
export COMPOSE_PROJECT_NAME=seeql
docker compose stop backend judge-worker-mysql judge-worker-mssql minio
docker compose up -d --no-recreate --wait mysql
python3 data/snapshot.py import /tmp/seeql-snapshot.tar.gz --replace
docker compose up -d --no-recreate --wait minio
docker compose start backend judge-worker-mysql judge-worker-mssql
```

Với project mới, chạy `docker compose create minio` để tạo volume trước khi import và `docker compose up -d` sau khi import thành công.

Script kiểm tra checksum trước khi ghi. Nếu import lỗi giữa chừng, giữ các dịch vụ ứng dụng ở trạng thái dừng và chạy lại với snapshot hợp lệ. Cần đủ chỗ cho bản giải nén trên host và một bản dữ liệu MinIO tạm trên volume đích.

Khi phục hồi vào một stack đã dùng, xử lý cache Redis cũ và các job RabbitMQ đang chờ trước khi mở lại ứng dụng. AI service lưu dữ liệu riêng trên SQLite.
