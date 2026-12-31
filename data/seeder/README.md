# Hướng dẫn khởi tạo dữ liệu mẫu toàn hệ thống SeeQL (`data/seeder`)

Bộ script khởi tạo dữ liệu mẫu sạch 100%, chia tách theo từng module đơn trách nhiệm:

- `seed_docker.py`: Điểm vào điều phối chính & tham số dòng lệnh.
- `bcrypt_hashes.py`: Kho 100 mã băm BCrypt `$2a$10$...` (60 ký tự, có salt riêng biệt) sinh và kiểm chứng trực tiếp bằng `BCryptPasswordEncoder` của Spring Security.
- `seed_config.py`: Danh sách 80 tài khoản phân vai độc lập (**5 `ADMIN`**, **25 `TEACHER`**, **50 `USER`**) và mẫu thông báo lỗi SQL.
- `minio_helper.py`: Tính mốc thời gian từ `01/10` đến hiện tại và tải đa luồng lên MinIO.
- `markdown_parser.py`: Bóc tách toàn bộ 323 đề bài `.md` đa phương ngữ (`MYSQL`, `MSSQL`) từ `data/problems/`.
- `seed_users.py`: Khởi tạo `role`, `users` và `user_role`.
- `seed_problems.py`: Khởi tạo `topic`, 323 `problem`, `problem_topic`, `problem_dialect`, `test_case` + tệp trên MinIO.
- `seed_contests.py`: Khởi tạo 6 kỳ thi từ tháng 10 đến tháng 11–12 (`ENDED`, `ONGOING`, `UPCOMING`, thể thức `IOI` & `ICPC`, `PUBLIC` & `PRIVATE`).
- `seed_submissions.py`: Khởi tạo chuỗi hành vi `RUN` $\rightarrow$ `SUBMIT` đa dạng từ tháng 10 đến hiện tại, bảng điểm `contest_problem_result` và `notification`.
- `seed_contest_activity.py`: Bổ sung lịch sử làm bài cho kỳ thi đã kết thúc mà chưa có lượt nộp nào, và nhật ký giám sát `contest_event_log` cho kỳ thi đã kết thúc hoặc đang diễn ra mà chưa có log. Chạy lại không sinh trùng.

---

## 1. Câu lệnh chạy trong Docker (từ thư mục gốc `D:\GITHUB\SeeQL`)

Đảm bảo `mysql`, `minio` và `backend` đã chạy (`docker compose up -d`), sau đó chạy:

```powershell
docker run --rm --entrypoint python --network seeql_default -v "${PWD}:/workspace" seeql-judge-worker:latest /workspace/data/seeder/seed_docker.py
```

- Nạp giới hạn số đề để test nhanh (mặc định `0` = nạp hết 323 bài tập): `--problem-limit 60`
- Xóa và sinh mới lại lịch sử nộp bài & thông báo của các tài khoản mẫu: `--reset-activity`

Chỉ bổ sung lịch sử làm bài và nhật ký giám sát cho kỳ thi trên CSDL đã seed sẵn (không chạy lại các bước khác):

```powershell
docker run --rm --entrypoint python --network seeql_default -v "${PWD}:/workspace" seeql-judge-worker:latest /workspace/data/seeder/seed_contest_activity.py
```

---

## 2. Danh sách tài khoản mẫu (Mật khẩu chung: `12345@Aa` — mỗi user một BCrypt hash riêng)

| Quyền (`user_role`)       | Số lượng          | Email đăng nhập                                    | Ghi chú                                                                                                                                                                                          |
| ---------------------------- | -------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ADMIN` (thuần Admin)     | **5 người**  | `admin1@seeql.local` → `admin5@seeql.local`      | Quản trị người dùng, phân quyền, chủ đề, toàn bộ bài tập & kỳ thi, Admin Dashboard                                                                                                 |
| `TEACHER` (thuần Teacher) | **25 người** | `teacher1@seeql.local` → `teacher25@seeql.local` | Phân bổ sở hữu trên toàn bộ 323 bài tập; tổ chức & giám sát kỳ thi, Teacher Dashboard                                                                                               |
| `USER` (thuần User)       | **50 người** | `user1@seeql.local` → `user50@seeql.local`       | Đủ 5 nhóm chân dung học tập (`user1@seeql.local` — *Nguyễn Minh Khoa* có Streak 10 ngày liên tiếp, Heatmap từ tháng 10, điểm yếu `JOIN`, 4 bài làm dở 68–82% testcase) |

### Mật khẩu các kỳ thi riêng tư (`PRIVATE`):

- **Đấu trường Truy vấn Nâng cao Lớp Chuyên đề** (`ONGOING`): `SEEQL2026`
- **Vòng loại Data Analytics SQL Challenge** (`UPCOMING`): `PTIT2026`

### Tạo hash đáp án cho đề đã có

Sau khi cập nhật judge worker cho cả hai dialect và chạy migration V13 ở backend,
chạy script sau với access token của admin trong biến môi trường `SEEQL_ADMIN_TOKEN`.

```bash
python3 data/seeder/backfill_expected_outputs.py http://localhost:8080
```

Có thể truyền `--problem-id ID` để chạy cho một đề. Script bỏ qua dialect đã có đủ
hash và bảng Expected cho sample. Dialect thiếu hash vẫn dùng luồng chấm cũ cho
đến khi backfill hoặc lưu lại cấu hình chấm thành công. Chạy lại script sau khi
import đề bằng seeder.
