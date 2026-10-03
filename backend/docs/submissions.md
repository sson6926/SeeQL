# Backend Submission / Run

Repository này giữ phần backend: API, snapshot MinIO, outbox, khai báo queue,
nhận kết quả và bảo trì submission. Máy chấm được phát triển, triển khai riêng
bởi người phụ trách worker. Hợp đồng tích hợp nằm ở phần bên dưới.

## Khởi động

`docker compose up -d --build` từ thư mục gốc chạy backend, MySQL SeeQL, Redis,
MinIO và RabbitMQ. Compose không khởi động máy chấm hoặc database sandbox.

Backend vẫn nhận bài và publish job khi chưa có worker. Bài chưa được chấm sẽ ở
`PENDING`; sau mặc định 15 phút, reconciler chuyển sang
`FAILED/JUDGE_DEADLINE_EXCEEDED`. Chỉ có kết quả chấm khi worker bên ngoài
kết nối RabbitMQ/MinIO và gửi result đúng hợp đồng.

Backend chạy ngoài Docker dùng MySQL `localhost:3307`, Redis `localhost:6379`,
MinIO `localhost:9000`. Đặt `SPRING_RABBITMQ_USERNAME=judge`,
`SPRING_RABBITMQ_PASSWORD=judge` khi dùng RabbitMQ của Compose.
RabbitMQ UI: `http://localhost:15672`, tài khoản local `judge/judge`.
Redis local: password `redis`.

Migration được sửa trực tiếp trong **V1** theo yêu cầu vì chưa chạy V1.
Môi trường test sử dụng database riêng; không chạy migration này lên database đã có V1 cũ.

## Dữ liệu và quan hệ

- `Submission.user`: `@ManyToOne` lazy → `User`.
- `Submission.problem`: `@ManyToOne` lazy → `Problem`.
- `User.submissions`, `Problem.submissions`: `@OneToMany(mappedBy=...)`.
- `JudgeOutbox.submission`: `@OneToOne`, unique một job/lần nộp.
- Không cascade xoá user/problem từ submission. API trả DTO, không serialize entity graph.
- Thêm `kind`, `finished_at`, `passed_count`, `total_count`, `failure_code`,
  `result_key`, `error_message`, `error_line`, `error_column`.

`status` mô tả tiến trình; `verdict` mô tả kết quả chấm. Bản này chuyển
`PENDING → COMPLETED/FAILED`; result consumer cũng nhận được `RUNNING` nếu bổ sung worker gửi tiến độ.

## Chuẩn bị đề (ADMIN)

1. Tạo problem `QUERY`, giới hạn thời gian từ 1 đến 30000 ms.
2. `POST /api/problems/{id}/schemas` với
   `{"name":"schema.sql","content":"CREATE TABLE numbers(n INT);"}`.
3. `POST /api/problems/{id}/testcases` với
   `{"seed":"INSERT INTO numbers VALUES (1),(2);","isSample":true}`.
   Tạo thêm test ẩn với `isSample:false`.
4. `PUT /api/problems/{id}/solution` với
   `{"sql":"SELECT n FROM numbers ORDER BY n"}`.
5. Đặt problem `status=PUBLISHED` qua `PATCH /api/problems/{id}`.

SQL schema, seed và solution phải phù hợp dialect người nộp chọn. Model đề hiện có
một bộ schema/solution dùng chung, chưa có bộ đề riêng theo từng dialect.
Backend nhận job **QUERY với dialect MYSQL hoặc POSTGRESQL**; worker cần triển khai
hỗ trợ dialect tương ứng. `STORED_PROCEDURE` trả HTTP 422
vì chưa có hợp đồng đầu vào/đầu ra để chấm procedure.

## API của người làm bài

Tất cả endpoint sau yêu cầu `Authorization: Bearer <accessToken>`.

| API | Ý nghĩa |
| --- | --- |
| POST /api/v1/submissions/problems/{problemId} | Chấm toàn bộ test |
| POST /api/v1/submissions/problems/{problemId}/runs | Chỉ chấm test mẫu |
| GET /api/v1/submissions/{id} | Kết quả submit, chủ bài hoặc ADMIN |
| GET /api/v1/submissions/runs/{id} | Kết quả run kèm output test mẫu, chủ bài hoặc ADMIN |
| GET /api/v1/submissions?page=0&size=20&sort=id,desc | Lịch sử submit của chính người gọi |
| GET /api/v1/submissions/runs?page=0&size=20&sort=id,desc | Lịch sử run của chính người gọi |

Lịch sử dùng Spring `Pageable`: mặc định `page=0`, `size=20`, `sort=id,desc`;
size tối đa 100. Có thể sort theo `id`, `submittedAt`, `finishedAt`,
`executionTimeMs`, `status`, `verdict`, `dialect`.

POST body:

```json
{"sql":"SELECT n\nFROM numbers\nORDER BY n","dialect":"MYSQL"}
```

POST trả `202 Accepted`, `Location` trỏ đến API lấy kết quả; `data.id` là ID cần poll.
GET trả HTTP 200 kể cả khi bài sai. API giữ wrapper hiện có: `{"code":200,"message":"Success","data":{...}}`.

Ví dụ phần `data` khi worker gửi lỗi SQL có vị trí do parser/database cung cấp:

```json
{
  "id": 123,
  "kind": "SUBMIT",
  "status": "COMPLETED",
  "verdict": "RUNTIME_ERROR",
  "errorMessage": "Unknown column in query.",
  "errorLine": 2,
  "errorColumn": 3,
  "failureCode": null,
  "cases": null
}
```

Dòng/cột bắt đầu từ **1** trong SQL gốc. Một số lỗi MySQL chỉ có dòng; nhiều lỗi
thực thi không có vị trí đáng tin cậy, khi đó các field tương ứng là `null`.
Không đoán vị trí từ giá trị của dữ liệu test.

Với `WRONG_ANSWER`, `errorMessage` nêu lệch số cột, số dòng, giá trị hoặc thứ tự.
`errorLine/errorColumn = null`: khác đáp án không chứng minh được dòng SQL nào sai.
Trong RUN, `cases[].mismatch.resultRow/resultColumn` chỉ ra **dòng/cột của kết quả**
khác đầu tiên khi đề yêu cầu thứ tự. Đây không phải vị trí trong mã SQL.
Khi bỏ qua thứ tự, trả lý do khác tập dòng/số lần lặp thay vì ghép dòng tuỳ ý.

SUBMIT không trả output, đáp án, test ID hay giá trị test ẩn. RUN trả
`cases[].userOutput`, `expectedOutput`, `error`, `mismatch` cho test mẫu.
Worker phải chuyển lỗi DB sang thông báo công khai, loại bỏ raw error chứa
seed, đường dẫn hoặc dữ liệu hệ thống trước khi gửi backend.

## Luồng thực thi

```mermaid
sequenceDiagram
    participant U as Client
    participant B as Backend
    participant D as MySQL SeeQL
    participant M as MinIO
    participant R as RabbitMQ
    participant W as Worker bên ngoài
    U->>B: POST SQL + dialect
    B->>M: Lưu SQL, snapshot schema/solution/tests
    B->>D: Một transaction: Submission + JudgeOutbox
    B-->>U: 202 + id
    B->>R: Publisher đọc outbox, gửi job
    R-->>B: Confirm + không có returned message
    B->>D: published_at
    R->>W: Job
    W->>M: Đọc snapshot
    W->>W: Tạo DB sandbox + tài khoản chỉ SELECT
    W->>W: Chạy solution, SQL user, so sánh
    W->>M: Lưu output RUN
    W->>R: Result (chờ confirm)
    W->>R: ACK job
    R->>B: Result
    B->>D: Lock submission, ghi kết quả, commit
    B->>R: ACK result
    U->>B: GET kết quả
```

Mỗi submission có namespace `judge/{runs|submissions}/{uuid}/`.
Backend khóa problem khi copy schema/test/solution để cùng snapshot không bị thay đổi
bởi các API sửa đề. UUID chỉ định danh object; ID job vẫn là `submission.id`.
Output RUN có UUID riêng cho mỗi lần worker thực thi, tránh lần giao trùng ghi đè
output mà backend đã chấp nhận.

## Hợp đồng tích hợp worker bên ngoài

Nguồn định nghĩa payload: [JudgeMessages.java](../src/main/java/com/shawnix/seeql/judge/JudgeMessages.java).
Backend khai báo các exchange direct và queue durable sau:

| Exchange | Routing key | Queue | Bên nhận |
| --- | --- | --- | --- |
| judge.jobs | run.v1 | judge.run.v1 | Worker |
| judge.jobs | submit.v1 | judge.submit.v1 | Worker |
| judge.results | result.v1 | judge.result.v1 | Backend |

Mỗi queue có `.retry` và `.dlq`; exchange `judge.retry` và `judge.dead`
dùng cùng routing key. Queue retry có TTL 5000 ms rồi quay lại queue chính.
Worker dùng JSON UTF-8, message persistent, publisher confirms và consumer ACK thủ công.
Chỉ ACK job sau khi result đã được broker confirm và route thành công.

Ví dụ job:

```json
{
  "kind": "SUBMIT",
  "submissionId": 123,
  "userId": 42,
  "problemId": 15,
  "dialect": "MYSQL",
  "questionType": "QUERY",
  "sqlQueryKey": "judge/submissions/11111111-1111-4111-8111-111111111111/query.sql",
  "schemaKey": "judge/submissions/11111111-1111-4111-8111-111111111111/schema.sql",
  "solutionQueryKey": "judge/submissions/11111111-1111-4111-8111-111111111111/solution.sql",
  "testCases": [
    {
      "id": 101,
      "seedDataKey": "judge/submissions/11111111-1111-4111-8111-111111111111/tests/101.sql",
      "isSample": false
    }
  ],
  "timeLimitMs": 2000,
  "createdAt": "2026-09-20T00:00:00Z"
}
```

`seedDataKey` có thể null (không có seed). RUN chỉ chứa test mẫu.
Các key trỏ tới snapshot trong bucket MinIO `seeql`; worker cần kết nối được
RabbitMQ và MinIO, không đọc database ứng dụng.

Ví dụ result:

```json
{
  "kind": "SUBMIT",
  "submissionId": 123,
  "status": "COMPLETED",
  "verdict": "WRONG_ANSWER",
  "executionTimeMs": 134,
  "passedCount": 0,
  "totalCount": 1,
  "resultKey": null,
  "failureCode": null,
  "errorMessage": "Output values differ.",
  "errorLine": null,
  "errorColumn": null,
  "finishedAt": "2026-09-20T00:00:02Z"
}
```

- `kind`, `submissionId` phải khớp job; `totalCount` của kết quả COMPLETED
  phải bằng số test trong job; `0 <= passedCount <= totalCount`.
- `COMPLETED` cần verdict, `failureCode=null`; ACCEPTED cần passedCount=totalCount.
- `FAILED` dành cho lỗi hạ tầng/dữ liệu đề: `verdict=null`, có `failureCode`.
  Kết quả cuối cần `finishedAt` ở dạng ISO-8601 có timezone.
- `errorMessage` tối đa 2000 ký tự; dòng/cột bắt đầu từ 1 và được phép null.
  Nếu có errorColumn thì phải có errorLine. Không đoán vị trí lỗi logic.
- Với RUN, lưu JSON `{"cases":[...]}` ở cùng namespace với SQL:
  `judge/runs/{uuid-của-job}/results/{uuid-của-lần-chấm}.json`.
  Gửi key đó trong resultKey. SUBMIT giữ resultKey=null.
- Phải xử lý delivery lặp an toàn. Backend giữ kết quả cuối đầu tiên và bỏ qua
  kết quả cuối đến sau; mỗi lần chấm RUN cần key output riêng.
- `JudgeMaintenance` là tác vụ backend: publish outbox, hết hạn job và dọn Run.
  Đây không phải máy chấm và vẫn được giữ nguyên.

## Quy tắc chấm bàn giao cho người viết worker

Các quy tắc dưới đây là yêu cầu tích hợp cho worker bên ngoài, không phải logic
chạy SQL trong backend. Backend kiểm tra loại bài QUERY, timeLimitMs tối đa 30000
và số test từ 1 đến 100 khi tạo job.

- Một câu SELECT; hỗ trợ WITH, UNION và window functions.
- Bài có tối đa 100 test áp dụng cho mỗi lần chấm.
- Chạy user và solution trên cùng schema/seed, bằng tài khoản chỉ SELECT.
- Dùng thứ tự dòng nếu **solution có ORDER BY ngoài cùng**; nếu không, so sánh
  multiset, giữ đúng số lượng dòng trùng.
- So sánh số cột, thứ tự cột, giá trị, NULL; không bắt alias cột giống nhau.
- Số được so sánh chính xác theo giá trị decimal, không có tolerance float mặc định.
- Không hỗ trợ SQL nhiều statement, DML/DDL, cross-schema/database, executable comments,
  optimizer hints và các hàm không thuộc phạm vi judge.
- Output tối đa 10000 dòng / 2 MiB mỗi truy vấn → `OUTPUT_LIMIT_EXCEEDED`.
  Preview tối đa 100 dòng / 256 KiB. Chấm trên toàn bộ kết quả trong giới hạn, không chỉ preview.
- Worker cần đặt database timeout theo `timeLimitMs`, giới hạn tổng thời gian job,
  CPU/RAM/PID và output trong môi trường triển khai riêng.
- Sandbox phải tách khỏi MySQL SeeQL; worker không cần credentials MySQL SeeQL.
- Người phụ trách worker triển khai dọn sandbox sau job, timeout và crash.

## Độ tin cậy và vận hành

- Job/result durable + persistent. Publisher kiểm tra cả confirm và returned message:
  broker ACK không đồng nghĩa message đã route tới queue.
- Outbox retry tối đa 10 lần với backoff tới 60 giây; hết retry → `FAILED/PUBLISH_FAILED`.
- Backend khai báo queue retry có delay 5 giây. Worker bên ngoài cần tự giới hạn
  số lần retry lỗi MinIO/sandbox; khi hết retry, gửi result FAILED và chuyển job vào DLQ.
- Result consumer retry lỗi tạm thời tối đa 5 lần; payload sai vào DLQ ngay.
- Khóa pessimistic khi áp dụng result; kết quả cuối đầu tiên thắng, duplicate/late result không ghi đè.
- Delivery là **at least once**: có thể chấm lặp; không cam kết exactly once.
- Reconciler mỗi phút chuyển job quá `app.judge.stale-minutes=15` sang FAILED.
  Result DLQ cần được vận hành kiểm tra; reconciler tránh bài treo vô hạn.
- Rate limit mặc định 20 request/user/phút bằng Redis Lua; Redis mất kết nối/timeout
  thì đếm từ MySQL dưới khóa user. Sau khi tạo RUN/SUBMIT, backend ghi trạng thái
  `PENDING` vào Redis sau khi transaction commit; event `RUNNING` và kết quả
  `COMPLETED`/`FAILED` cũng cập nhật cache sau commit. GET đọc cache trước,
  cache miss hoặc Redis lỗi thì đọc MySQL rồi làm ấm cache. RUN hoàn tất có thêm
  chi tiết test mẫu từ MinIO. Cache active có TTL 1 phút, kết quả cuối 10 phút;
  bản ghi DB vẫn là nguồn dữ liệu chính.
- RUN terminal được giữ 14 ngày (`app.judge.run-retention-days`).
  Sweep MinIO dọn namespace không còn submission sau ít nhất 1 ngày.
  SUBMIT được giữ lại. Không xoá tài sản đề dùng chung.
- POST chưa có Idempotency-Key: client gửi lại POST có thể tạo submission mới.
- Người phụ trách worker có thể triển khai consumer riêng cho Run và Submit
  bằng hai queue `judge.run.v1` và `judge.submit.v1`.
- Giám sát queue ready/unacked, các queue `judge.*.dlq` trong RabbitMQ UI;
  đối chiếu `judge_outbox.attempt_count/last_error/published_at` khi xử lý sự cố.

## Kiểm thử

Backend: từ `backend` chạy `./mvnw test` (Windows: `mvnw.cmd test`).
Tests dùng MySQL Testcontainers mới, kiểm tra V1, transaction/outbox, retry, duplicate,
đồng thời, phân quyền, test mẫu và kiểm tra result key.

Chạy backend với hạ tầng test riêng, cổng host được cấp ngẫu nhiên:

```sh
cd backend
./mvnw -DskipTests package
cd ..
docker compose -p seeql-judge-verification -f compose.yml -f compose.test.yml up -d --build
docker compose -p seeql-judge-verification -f compose.yml -f compose.test.yml down -v
```

`compose.test.yml` và `backend/Dockerfile.test` được giữ để chạy backend từ jar đã build.
Stack này không có máy chấm. Kiểm thử chấm đầu-cuối cần phối hợp với worker bên ngoài;
test backend sử dụng result giả lập và không phụ thuộc Python.

Tài liệu kỹ thuật tham chiếu:
[Spring AMQP confirms/returns](https://docs.spring.io/spring-amqp/reference/amqp/template.html),
[PostgreSQL statement timeout](https://www.postgresql.org/docs/17/runtime-config-client.html),
[MySQL SELECT timeout](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html#sysvar_max_execution_time).
