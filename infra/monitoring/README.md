# SeeQL monitoring local

Chạy từ thư mục gốc của SeeQL.

```powershell
$env:GATEWAY_PORT = "18080"
docker compose -f compose.yml -f compose.monitoring.yml up -d --build
```

- [SeeQL Overview](http://localhost:3001/d/seeql-overview) hiển thị tình trạng API, thời gian trả kết quả, backlog và cảnh báo.
- [Judge Pipeline](http://localhost:3001/d/seeql-judge) hiển thị dispatch, queue RabbitMQ, worker theo dialect và xử lý kết quả.
- [Prometheus Targets](http://localhost:9090/targets) hiển thị trạng thái scrape. Worker dùng chung network namespace với sandbox nên target là `mysql-sandbox:9101` và `mssql-sandbox:9101`.
- Grafana dùng tài khoản `admin` với mật khẩu `admin` khi tạo volume lần đầu. Đặt `GRAFANA_ADMIN_PASSWORD` trước lần chạy đầu nếu cần mật khẩu khác.

Tỷ lệ đúng hạn trên Overview tính trên các job đạt trạng thái cuối trong cửa sổ truy vấn. Job đang chờ được hiển thị trong hai ô backlog và tuổi job lâu nhất. Ngưỡng thử là 10 giây cho Run và 60 giây cho Submit. Kết quả SQL sai vẫn được tính là đã chấm nếu hoàn tất đúng hạn. Cảnh báo hiển thị trên Overview và trong Prometheus. Bản local chưa cấu hình kênh gửi thông báo.

## Kiểm tra

```powershell
docker compose -f compose.yml -f compose.monitoring.yml config --quiet
docker compose -f compose.yml -f compose.monitoring.yml exec prometheus promtool check config /etc/prometheus/prometheus.yml
```

Thử một Run và một Submit cho từng dialect. Kiểm tra `seeql_judge_completed_total` và `seeql_worker_judge_duration_seconds_count` trong Prometheus. Để thử cảnh báo queue thiếu consumer trên môi trường local, dừng một worker, gửi bài đúng dialect đó và đợi đủ 3 phút. Sau khi xác nhận cảnh báo, khởi động lại worker và kiểm tra queue thoát bài.
