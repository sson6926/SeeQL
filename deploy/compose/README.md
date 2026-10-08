# Hướng dẫn Deploy với Docker Compose

Thư mục này chứa cấu hình Docker Compose dành riêng cho việc triển khai (deploy) toàn bộ hệ thống SeeQL.

## 1. Cấu hình biến môi trường
Tạo file `.env` từ file mẫu `.env.example`:
```bash
cp deploy/compose/.env.example deploy/compose/.env
```
Mở file `deploy/compose/.env` và cập nhật lại các mật khẩu (MySQL, Redis, RabbitMQ, MinIO) theo mong muốn. (File `.env` này đã được thêm vào `.gitignore` để tránh rò rỉ).

## 2. Khởi chạy toàn bộ hệ thống
Tại thư mục gốc dự án:
```bash
docker compose -f deploy/compose/compose.yml --env-file deploy/compose/.env up -d --build
```

Hoặc di chuyển vào thư mục `deploy/compose`:
```bash
cd deploy/compose
docker compose up -d --build
```

## 3. Kiểm tra trạng thái dịch vụ
```bash
docker compose -f deploy/compose/compose.yml ps
```

## 4. Dừng hệ thống
```bash
docker compose -f deploy/compose/compose.yml down
```
*(Nếu muốn xóa cả volumes dữ liệu: thêm cờ `-v`)*

