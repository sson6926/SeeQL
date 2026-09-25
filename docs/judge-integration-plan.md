# Judge Worker Integration Plan

## 1. Mục tiêu

Tích hợp `feat/judge` vào `develop`, thống nhất contract backend/worker và dùng Redis làm lớp đọc nhanh cho frontend short polling sau mỗi RUN hoặc SUBMIT.

- MySQL là source of truth cho lịch sử và summary.
- Redis lưu trạng thái/result tạm thời có TTL.
- MinIO chỉ lưu input snapshot; không lưu result JSON.
- Worker không kết nối Redis trực tiếp.

```text
POST RUN/SUBMIT
  -> Backend: MySQL Submission + Outbox + Redis PENDING
  -> RabbitMQ job
  -> Judge Worker
  -> RabbitMQ result
  -> Backend: update MySQL + cache Redis
  -> Frontend short polling
```

## 2. Contract đã chốt

### Job message

```json
{
  "submissionId": 123,
  "kind": "RUN",
  "dialect": "MYSQL",
  "questionType": "QUERY",
  "sqlQueryKey": "judge/runs/uuid/query.sql",
  "schemaKey": "judge/runs/uuid/schema.sql",
  "solutionQueryKey": "judge/runs/uuid/solution.sql",
  "testCases": [
    { "id": 1, "seedDataKey": "judge/runs/uuid/tests/1.sql" }
  ],
  "timeLimitMs": 2000
}
```

Quy tắc:

- `seedDataKey` được phép `null` để chạy trên schema rỗng.
- Bỏ `jobId`, `userId`, `problemId`, `createdAt`, `isSample`, test name và `resultKey`.
- Backend lọc sample trước khi tạo RUN job; worker chấm toàn bộ danh sách nhận được.
- MVP chỉ nhận `MYSQL` và `QUERY`.

### RUN result

```json
{
  "submissionId": 123,
  "status": "COMPLETED",
  "verdict": "WRONG_ANSWER",
  "executionTimeMs": 25,
  "passedCount": 1,
  "totalCount": 2,
  "errorMessage": null,
  "cases": [
    {
      "testCaseId": 1,
      "verdict": "ACCEPTED",
      "executionTimeMs": 10,
      "expectedOutput": { "columns": ["name"], "rows": [["Alice"]] },
      "actualOutput": { "columns": ["name"], "rows": [["Alice"]] },
      "errorMessage": null
    }
  ]
}
```

### SUBMIT result

```json
{
  "submissionId": 124,
  "status": "COMPLETED",
  "verdict": "ACCEPTED",
  "executionTimeMs": 53,
  "passedCount": 10,
  "totalCount": 10,
  "errorMessage": null,
  "cases": null
}
```

Quy tắc:

- Giữ `totalCount` để backend đối chiếu với `Submission.totalCount`.
- Bỏ `kind`, `jobId`, `finishedAt`, `failureCode`, `errorLine`, `errorColumn` và `resultKey`.
- Backend tự đặt `finishedAt` khi commit final result.
- RUN hoàn thành có `cases`; SUBMIT và FAILED luôn có `cases = null`.
- SUBMIT không expose expected/actual output của hidden tests.
- `errorMessage` chỉ chứa nguyên văn lỗi database server của user SQL khi verdict là `RUNTIME_ERROR`.
- Internal failure trả `FAILED`, `verdict = null`, `errorMessage = null`; chi tiết chỉ ghi worker log với `submissionId`.

### Status và verdict

```text
Status:  PENDING, RUNNING, COMPLETED, FAILED
Verdict: ACCEPTED, WRONG_ANSWER, TIME_LIMIT_EXCEEDED,
         RUNTIME_ERROR, OUTPUT_LIMIT_EXCEEDED
```

MVP chỉ dùng `PENDING -> COMPLETED/FAILED`; giữ `RUNNING` nhưng chưa phát progress event. Bỏ `COMPILE_ERROR`; syntax error được map thành `RUNTIME_ERROR`.

## 3. Redis cho short polling

### Key và value

Không dùng version suffix:

```text
judge:submission:{submissionId}
```

PENDING cache:

```json
{
  "submissionId": 123,
  "userId": 10,
  "kind": "SUBMIT",
  "status": "PENDING",
  "verdict": null,
  "executionTimeMs": null,
  "passedCount": null,
  "totalCount": 10,
  "errorMessage": null,
  "cases": null
}
```

`userId` là metadata nội bộ để kiểm tra ownership trên cache hit và không cần trả ra frontend. Final RUN cache thêm `cases`; final SUBMIT chỉ chứa summary.

### Read path

```text
GET submission
  -> GET judge:submission:{id}
     -> hit: kiểm tra cached userId/kind, trả response
     -> miss: đọc MySQL, kiểm tra ownership, cache summary, trả response
```

Redis không thay thế authorization. Backend không được trả cache chỉ dựa trên `submissionId`.

### Write path và idempotency

Khi tạo submission:

1. Commit `Submission` và `JudgeOutbox` trong MySQL.
2. Sau commit, cache PENDING.
3. Cache lỗi không làm rollback submission; API fallback MySQL.

Khi nhận final result:

1. Parse, load/lock Submission và validate result.
2. Update summary và commit MySQL.
3. Cache final result trong Redis.
4. ACK RabbitMQ sau khi xử lý xong.

Duplicate handling:

- Terminal và result giống nhau: vẫn ghi/refresh Redis rồi ACK.
- Terminal nhưng result khác: giữ result đầu tiên, rebuild cache từ DB rồi ACK.
- Không return ngay khi thấy terminal vì retry có thể đang phục hồi cache.

### TTL và frontend polling

```text
JUDGE_ACTIVE_CACHE_TTL=1800
JUDGE_FINAL_CACHE_TTL=3600
```

- PENDING/RUNNING: 30 phút.
- COMPLETED/FAILED: 1 giờ.
- Redis miss sau TTL fallback MySQL.
- RUN detail đã hết TTL trả summary với `cases = null`.

Polling gợi ý:

```text
0-10 giây:   mỗi 1 giây
10-30 giây:  mỗi 2 giây
sau 30 giây: mỗi 5 giây
```

Dừng khi COMPLETED, FAILED, 404 hoặc đạt client timeout.

## 4. Giới hạn RUN payload

RUN cases đi qua RabbitMQ nên phải giới hạn:

```text
MAX_RESULT_ROWS=100
MAX_RESULT_COLUMNS=50
MAX_CELL_LENGTH=1000
MAX_RUN_RESULT_BYTES=512000
```

Output vượt giới hạn được map thành `OUTPUT_LIMIT_EXCEEDED`. Không publish RUN result không giới hạn kích thước.

## 5. RabbitMQ naming

Không dùng suffix `v1`:

```text
Exchanges:
  judge.jobs
  judge.results
  judge.retry
  judge.dead

Queues:
  judge.run
  judge.submit
  judge.result
  judge.run.retry
  judge.submit.retry
  judge.result.retry
  judge.run.dlq
  judge.submit.dlq
  judge.result.dlq

Routing keys:
  run
  submit
  result
```

Worker dùng manual ACK, persistent messages và publisher confirms. Retry publish tới `judge.retry` bằng routing key `run` hoặc `submit`; retry queue dùng TTL đưa job về `judge.jobs`.

## 6. Kế hoạch theo commit

### Commit 1: Merge judge worker source

```text
merge: integrate feat/judge into develop
```

- Merge `origin/feat/judge` vào nhánh tích hợp từ `develop`.
- Không sửa contract trong merge commit.
- Kiểm tra bằng `git diff --check develop...HEAD`.

### Commit 2: Simplify backend job contract

```text
refactor(backend): simplify judge job contract
```

- Đổi `JudgeMessages.Test` thành `JudgeMessages.TestCase`.
- Bỏ job fields đã loại và `resultKey`.
- Cho phép `seedDataKey = null`.
- Giữ sample filtering trong `SubmissionService`.
- Cập nhật serialization tests và docs.

File chính:

```text
backend/.../judge/JudgeMessages.java
backend/.../service/SubmissionService.java
backend/src/test/.../SeeQlApplicationTests.java
backend/docs/submissions.md
```

### Commit 3: Align worker input contract

```text
refactor(judge): align job model with backend contract
```

- `TestCaseInput` -> `JudgeTestCase`.
- `queryKey` -> `sqlQueryKey`.
- `solutionKey` -> `solutionQueryKey`.
- `seedKey` -> `seedDataKey`.
- Bỏ job ID, test name và sample flag.
- Validate MYSQL/QUERY.
- Không apply seed khi key null.
- Cập nhật model/service tests.

### Commit 4: Align result contract and persistence fields

```text
refactor(judge): align final result contract
```

Worker:

- Dùng status/verdict đã chốt.
- Giữ `totalCount`; thêm `cases` nullable.
- Bỏ các result fields đã loại.
- Chỉ RUN gửi cases; internal failure không gửi error detail.

Backend:

- Đơn giản hóa `JudgeMessages.Result`.
- Backend tự đặt `finishedAt`.
- Validate count/verdict/cases theo kind.
- Bỏ `failureCode`, `errorLine`, `errorColumn`, `resultKey` khỏi entity, DTO, migration, service, tests và docs.

Nếu migration khởi tạo đã chạy trên môi trường cần giữ dữ liệu, tạo migration mới để drop columns thay vì sửa migration cũ.

### Commit 5: Bound RUN result payload

```text
feat(judge): enforce run result limits
```

- Giữ ResultSet dạng `columns` và `rows`.
- Giới hạn rows, columns, cell length và serialized bytes.
- Map vượt giới hạn thành `OUTPUT_LIMIT_EXCEEDED`.
- SUBMIT không tạo expected/actual output.
- Thêm tests cho limit và hidden-output protection.

### Commit 6: Add Redis polling cache

```text
feat(backend): cache judge status and results in Redis
```

- Model cache nội bộ chứa userId, summary và optional RUN cases.
- Key `judge:submission:{submissionId}`.
- Cache PENDING sau DB commit.
- Cache final RUN/SUBMIT sau result handling.
- Endpoint Redis-first, MySQL fallback.
- Kiểm tra ownership/kind trên cache hit.
- Terminal duplicate có thể phục hồi cache.
- Thêm active/final TTL config và tests.

### Commit 7: Align RabbitMQ topology

```text
refactor(judge): align RabbitMQ topology
```

- Backend đổi toàn bộ queue/routing key sang naming không version.
- Worker consume `judge.run` và `judge.submit`.
- Worker publish tới `judge.results` bằng routing key `result`.
- Retry qua `judge.retry` bằng routing key `run`/`submit`.
- Header retry thống nhất `judge-attempt`.
- Bỏ topology `seeql.judge.*`.
- Giữ manual ACK, persistence, confirms, TTL retry và DLQ.

### Commit 8: Add worker to Compose

```text
feat(infra): run judge worker in compose stack
```

- Thêm `judge-worker`, không expose port.
- Dùng RabbitMQ credential `judge/judge`.
- Kết nối bằng Compose service names và health dependencies.
- Thêm worker limits và backend Redis TTL configs.

```text
RABBITMQ_URL=amqp://judge:judge@rabbitmq:5672/
RABBITMQ_RUN_QUEUE=judge.run
RABBITMQ_SUBMIT_QUEUE=judge.submit
RABBITMQ_RESULT_EXCHANGE=judge.results
RABBITMQ_RESULT_ROUTING_KEY=result
RABBITMQ_RETRY_EXCHANGE=judge.retry
MINIO_ENDPOINT=minio:9000
MINIO_BUCKET=seeql
MYSQL_HOST=mysql
MYSQL_PORT=3306
MAX_RESULT_ROWS=100
MAX_RESULT_COLUMNS=50
MAX_CELL_LENGTH=1000
MAX_RUN_RESULT_BYTES=512000
JUDGE_ACTIVE_CACHE_TTL=1800
JUDGE_FINAL_CACHE_TTL=3600
```

### Commit 9: Add contract, cache and E2E tests

```text
test(judge): cover backend worker polling flow
```

- Shared JSON fixtures cho Java/Python contract tests.
- RUN accepted/WA với Redis cases.
- SUBMIT không có hidden cases.
- Raw DB error cho user RUNTIME_ERROR.
- Timeout, output limit và internal failure.
- Redis hit, miss fallback và ownership.
- PENDING cache sau commit.
- Duplicate result phục hồi cache.
- E2E short polling tới terminal state.

Kiểm tra cuối:

```bash
cd backend && ./mvnw test
cd ../judge-worker && pytest && ruff check . && mypy src
cd .. && docker compose config
docker compose -f compose.test.yml up --build --abort-on-container-exit
```

## 7. Các phần chưa refactor

- Giữ snapshot query/schema/solution/test data vào MinIO.
- Giữ transactional outbox hiện tại.
- Giữ stale-job maintenance và cleanup hiện tại.
- Chưa phát progress event RUNNING.
- Chưa refactor publisher confirm đang chờ trong DB transaction.

## 8. Điều kiện hoàn thành

- Backend và worker dùng chung contract.
- Không còn `resultKey`, MinIO result JSON, `failureCode`, `errorLine`, `errorColumn`.
- `totalCount` vẫn có trong final result.
- RUN cases chỉ đi qua RabbitMQ và tồn tại tạm thời trong Redis.
- SUBMIT không expose hidden output.
- Raw DB error chỉ có trong user SQL `RUNTIME_ERROR`.
- Internal error không xuất hiện trong result/API.
- Redis cache phục vụ short polling cho RUN và SUBMIT, có ownership check và MySQL fallback.
- Không còn suffix `v1` trong Redis/RabbitMQ judge naming.
- Backend, worker và E2E tests đều pass.
