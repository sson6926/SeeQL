# Plan: Judge Worker mới cho SeeQL

## 1. Mục tiêu MVP

Xây mới Judge Worker với một luồng đơn giản, rõ ràng và dễ mở rộng:

```text
RabbitMQ Job
    → validate payload
    → tải SQL/schema/seed từ MinIO
    → tạo MySQL sandbox
    → apply schema
    → với từng test case:
        → truncate dữ liệu cũ
        → apply seed
        → chạy solution SQL
        → chạy user SQL
        → so sánh kết quả
    → tổng hợp JudgeResult
    → drop sandbox
    → publish kết quả về RabbitMQ
    → publisher confirm
    → ACK job
```

Phạm vi MVP:

- Chỉ hỗ trợ `QuestionType.QUERY`.
- Chỉ hỗ trợ MySQL.
- `RUN` chấm sample test và trả preview.
- `SUBMIT` chấm toàn bộ test và không trả expected output.
- Worker không xử lý ranking.
- User SQL chỉ được phép thực hiện `SELECT`.
- Một job sử dụng một sandbox database.
- Schema chỉ apply một lần cho toàn bộ job.
- Giữa các test case sử dụng `TRUNCATE + seed` để reset dữ liệu.
- Chưa làm outbox, distributed lock, metrics/dashboard hoặc sandbox orchestration phức tạp.

---

# 2. Contract tối thiểu

## Job message

Worker nhận message chứa đầy đủ object key cần thiết và không cần đọc catalog database.

```json
{
  "jobId": "8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
  "submissionId": 8801,
  "kind": "SUBMIT",
  "questionType": "QUERY",
  "queryKey": "submissions/8801/query.sql",
  "solutionKey": "problems/15/solution.sql",
  "schemaKey": "problems/15/schema.sql",
  "testCases": [
    {
      "id": 101,
      "name": "Sample 1",
      "seedKey": "problems/15/tests/101/seed.sql",
      "sample": true
    }
  ],
  "timeLimitMs": 2000
}
```

Quy tắc:

- `jobId` định danh một job cụ thể và hỗ trợ tracing/redelivery.
- `kind` chỉ nhận `RUN` hoặc `SUBMIT`.
- `questionType` trong MVP chỉ nhận `QUERY`.
- `RUN` chỉ chạy test có `sample = true`.
- `SUBMIT` chạy toàn bộ `testCases`.
- `timeLimitMs > 0`.
- Worker chỉ nhận object key, không nhận trực tiếp nội dung SQL trong RabbitMQ message.

---

## Result message

```json
{
  "jobId": "8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
  "submissionId": 8801,
  "kind": "SUBMIT",
  "status": "DONE",
  "verdict": "WRONG_ANSWER",
  "passedCases": 1,
  "totalCases": 2,
  "executionTimeMs": 134,
  "errorMessage": null,
  "preview": null
}
```

### Status

```text
DONE
ERROR
```

`DONE` nghĩa là quá trình chấm đã hoàn thành, kể cả khi bài không Accepted.

`ERROR` nghĩa là worker không thể hoàn thành quá trình chấm do lỗi hệ thống, solution, storage, sandbox hoặc lỗi hạ tầng khác.

### Verdict

```text
ACCEPTED
WRONG_ANSWER
TIME_LIMIT
COMPILE_ERROR
RUNTIME_ERROR
```

Nếu:

```text
status = ERROR
```

thì:

```text
verdict = null
```

Không sử dụng `Verdict.ERROR`.

---

## RUN preview

Với `RUN`:

```json
{
  "preview": {
    "cases": [
      {
        "testCaseId": 101,
        "name": "Sample 1",
        "verdict": "WRONG_ANSWER",
        "executionTimeMs": 42,
        "userOutput": {
          "columns": ["city", "total"],
          "rows": [
            ["Hanoi", 12]
          ]
        },
        "expectedOutput": {
          "columns": ["city", "total"],
          "rows": [
            ["Hanoi", 13]
          ]
        },
        "errorMessage": null
      }
    ]
  }
}
```

`SUBMIT` luôn:

```text
preview = null
```

để không lộ hidden test hoặc expected output.

---

# 3. Cấu trúc source

```text
judge-worker/
├── pyproject.toml
├── Dockerfile
├── .dockerignore
├── .env.example
│
├── src/
│   └── seeql_judge/
│       ├── __init__.py
│       ├── __main__.py
│       ├── main.py
│       ├── settings.py
│       │
│       ├── domain/
│       │   ├── __init__.py
│       │   ├── models.py
│       │   ├── enums.py
│       │   ├── errors.py
│       │   └── comparator.py
│       │
│       ├── application/
│       │   ├── __init__.py
│       │   └── judge_service.py
│       │
│       └── infrastructure/
│           ├── __init__.py
│           │
│           ├── storage/
│           │   ├── __init__.py
│           │   └── minio_store.py
│           │
│           ├── database/
│           │   ├── __init__.py
│           │   ├── mysql_sandbox.py
│           │   └── mysql_executor.py
│           │
│           └── messaging/
│               ├── __init__.py
│               └── rabbitmq.py
│
└── tests/
    ├── unit/
    │   ├── domain/
    │   └── application/
    │
    ├── integration/
    │   ├── storage/
    │   ├── database/
    │   └── messaging/
    │
    └── e2e/
        └── test_worker_flow.py
```

Không thêm trong MVP:

```text
contracts/
ports.py
repositories/
DTO/
mapper/
use_cases/
```

---

# 4. Domain

## `domain/enums.py`

Chứa:

```text
JobKind
├── RUN
└── SUBMIT

QuestionType
└── QUERY

JudgeStatus
├── DONE
└── ERROR

Verdict
├── ACCEPTED
├── WRONG_ANSWER
├── TIME_LIMIT
├── COMPILE_ERROR
└── RUNTIME_ERROR
```

---

## `domain/models.py`

### JudgeJob

```text
JudgeJob
├── jobId
├── submissionId
├── kind
├── questionType
├── queryKey
├── solutionKey
├── schemaKey
├── testCases[]
└── timeLimitMs
```

### TestCaseInput

```text
TestCaseInput
├── id
├── name
├── seedKey
└── sample
```

### ResultSet

```text
ResultSet
├── columns[]
└── rows[][]
```

`ResultSet` là representation độc lập với PyMySQL.

Comparator không được nhận trực tiếp `Cursor`.

### ExecutionResult

```text
ExecutionResult
├── resultSet
└── executionTimeMs
```

### CaseResult

```text
CaseResult
├── testCaseId
├── name
├── verdict
├── executionTimeMs
├── userOutput
├── expectedOutput
└── errorMessage
```

### RunPreview

```text
RunPreview
└── cases[]
```

### JudgeResult

```text
JudgeResult
├── jobId
├── submissionId
├── kind
├── status
├── verdict
├── passedCases
├── totalCases
├── executionTimeMs
├── errorMessage
└── preview
```

---

# 5. `domain/errors.py`

Các exception mà Judge Worker hiểu:

```text
JudgeError
├── StorageError
├── SandboxError
├── QuerySyntaxError
├── QueryTimeoutError
└── QueryRuntimeError
```

Infrastructure chịu trách nhiệm chuyển exception của thư viện thành các exception này.

Ví dụ:

```text
PyMySQL syntax error
        ↓
QuerySyntaxError
        ↓
JudgeService
        ↓
COMPILE_ERROR
```

---

# 6. `domain/comparator.py`

Responsibility:

```text
Expected ResultSet
        +
Actual ResultSet
        ↓
normalize
        ↓
compare
        ↓
matched / not matched
```

API chính:

```python
compare(expected, actual) -> bool
```

Quy tắc MVP:

- Tên column không phân biệt hoa thường.
- Column order có ảnh hưởng.
- Row order không ảnh hưởng.
- Duplicate rows phải được giữ và đếm đúng.
- `NULL` phải được xử lý đúng.
- Các numeric value tương đương như `1`, `1.0`, `Decimal("1")` được coi là bằng nhau.

Các comparison policy phức tạp hơn có thể bổ sung sau nếu bài tập cần kiểm tra `ORDER BY` một cách riêng biệt.

---

# 7. `infrastructure/storage/minio_store.py`

Class:

```text
MinioStore
```

API chính:

```python
get_text(key) -> str
```

Dùng để tải:

```text
query.sql
solution.sql
schema.sql
seed.sql
```

Ví dụ:

```python
query_sql = await storage.get_text(job.query_key)
solution_sql = await storage.get_text(job.solution_key)
schema_sql = await storage.get_text(job.schema_key)
```

Nếu MinIO client sử dụng blocking I/O thì implementation không được block RabbitMQ event loop.

Có thể sử dụng:

```python
await asyncio.to_thread(...)
```

cho operation blocking.

Object không tồn tại hoặc lỗi đọc được map thành `StorageError`.

---

# 8. `infrastructure/database/mysql_sandbox.py`

Responsibility:

> Quản lý lifecycle của database sandbox dùng để chấm một job.

Một job chỉ tạo **một sandbox database**.

## Sandbox lifecycle

```text
CREATE DATABASE
      ↓
CREATE restricted runner
      ↓
APPLY SCHEMA
      ↓
READY
      ↓
Test 1
      ↓
TRUNCATE
      ↓
SEED 1
      ↓
JUDGE
      ↓
Test 2
      ↓
TRUNCATE
      ↓
SEED 2
      ↓
JUDGE
      ↓
...
      ↓
DROP runner
      ↓
DROP DATABASE
```

### Sandbox model

```text
Sandbox
├── databaseName
├── runnerUsername
└── runnerPassword
```

### Functions

```text
create()
apply_schema()
truncate()
apply_seed()
drop()
```

---

## `create()`

Tạo database tạm:

```text
judge_{submissionId}_{randomSuffix}
```

Ví dụ:

```text
judge_8801_a82f91
```

Random suffix tránh collision khi cùng submission được giao lại.

Runner chỉ được cấp quyền cần thiết trên sandbox hiện tại.

Trong scope `QUERY`, runner chỉ cần `SELECT`.

---

## `apply_schema()`

Chạy schema SQL bằng admin/setup connection.

Ví dụ:

```sql
CREATE TABLE users (...);
CREATE TABLE orders (...);
CREATE INDEX ...;
```

Schema chỉ apply **một lần cho mỗi job**.

Không apply lại schema giữa các test case.

---

## `truncate()`

Reset toàn bộ table data trước khi chạy test tiếp theo.

Ví dụ:

```sql
SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE order_items;
TRUNCATE TABLE orders;
TRUNCATE TABLE users;

SET FOREIGN_KEY_CHECKS = 1;
```

`truncate()` phải xác định các table thuộc sandbox và truncate toàn bộ table cần reset.

Mục tiêu:

```text
Test N kết thúc
      ↓
TRUNCATE
      ↓
database trở về trạng thái schema rỗng
      ↓
apply seed N+1
```

Do MVP chỉ hỗ trợ `QUERY` và runner chỉ có `SELECT`, user SQL không được phép thay đổi schema hoặc dữ liệu.

---

## `apply_seed()`

Chạy seed SQL của test case hiện tại bằng admin/setup connection.

```text
TRUNCATE
   ↓
seed.sql
   ↓
test data ready
```

---

## `drop()`

Luôn cleanup:

```text
DROP runner
DROP DATABASE
```

Phải chạy trong `finally` hoặc context manager.

Sandbox phải được drop kể cả khi:

- Solution lỗi.
- User SQL lỗi.
- Timeout.
- Comparator lỗi.
- Publish result không liên quan tới sandbox nữa.

---

# 9. `infrastructure/database/mysql_executor.py`

Responsibility:

> Thực thi solution SQL và user SQL bên trong sandbox.

API:

```python
execute(
    sandbox,
    sql,
    timeout_ms
) -> ExecutionResult
```

Flow:

```text
SQL
 ↓
restricted connection
 ↓
apply timeout
 ↓
execute
 ↓
fetch
 ↓
ResultSet
 ↓
ExecutionResult
```

Executor chịu trách nhiệm:

- Execute query.
- Đo execution time.
- Timeout.
- Fetch result.
- Giới hạn output nếu cần.
- Map MySQL errors.

Mapping:

```text
Syntax Error
    ↓
QuerySyntaxError
    ↓
COMPILE_ERROR


Timeout
    ↓
QueryTimeoutError
    ↓
TIME_LIMIT


Other query error
    ↓
QueryRuntimeError
    ↓
RUNTIME_ERROR
```

Timeout phải bao gồm quá trình execute/fetch và không được để query chạy vô hạn sau khi worker đã timeout.

---

# 10. `application/judge_service.py`

Đây là nơi điều phối toàn bộ quá trình chấm.

Class:

```text
JudgeService
```

API:

```python
judge(job) -> JudgeResult
```

Các function nội bộ có thể gồm:

```text
_select_test_cases()
_load_inputs()
_judge_case()
_aggregate_result()
_build_error_result()
```

---

## Flow đầy đủ

```text
JudgeJob
   ↓
select tests
   ↓
load query.sql
load solution.sql
load schema.sql
   ↓
CREATE SANDBOX
   ↓
APPLY SCHEMA
   ↓
for each test case
   │
   ├── TRUNCATE
   │
   ├── load seed.sql
   │
   ├── APPLY SEED
   │
   ├── execute solution
   │
   ├── execute user SQL
   │
   ├── compare
   │
   └── CaseResult
   │
   ▼
aggregate
   ↓
DROP SANDBOX
   ↓
JudgeResult
```

Pseudo:

```python
sandbox = await sandbox_manager.create(job)

try:
    await sandbox_manager.apply_schema(
        sandbox,
        schema_sql,
    )

    for test_case in test_cases:
        await sandbox_manager.truncate(sandbox)

        seed_sql = await storage.get_text(
            test_case.seed_key
        )

        await sandbox_manager.apply_seed(
            sandbox,
            seed_sql,
        )

        expected = await executor.execute(
            sandbox,
            solution_sql,
            job.time_limit_ms,
        )

        actual = await executor.execute(
            sandbox,
            user_sql,
            job.time_limit_ms,
        )

        matched = comparator.compare(
            expected.result_set,
            actual.result_set,
        )

finally:
    await sandbox_manager.drop(sandbox)
```

---

## RUN

```text
kind = RUN
```

Chỉ lấy:

```text
sample = true
```

Có:

```text
preview.userOutput
preview.expectedOutput
```

---

## SUBMIT

```text
kind = SUBMIT
```

Chạy toàn bộ test case.

Không expose:

```text
expectedOutput
userOutput
```

Result:

```text
preview = null
```

---

## Verdict rules

### Solution SQL lỗi

```text
status = ERROR
verdict = null
```

### User syntax error

```text
status = DONE
verdict = COMPILE_ERROR
```

### User timeout

```text
status = DONE
verdict = TIME_LIMIT
```

### User runtime error

```text
status = DONE
verdict = RUNTIME_ERROR
```

### Result mismatch

```text
status = DONE
verdict = WRONG_ANSWER
```

### Tất cả test pass

```text
status = DONE
verdict = ACCEPTED
```

Có thể dừng ngay khi user SQL gặp compile/runtime/timeout error.

Nếu chỉ `WRONG_ANSWER`, tiếp tục chạy các test còn lại để tính `passedCases`.

---

# 11. `infrastructure/messaging/rabbitmq.py`

Giữ RabbitMQ trong một module.

Có thể chia thành các class:

```text
RabbitMQConnection
JudgeJobConsumer
JudgeResultPublisher
```

Không cần tách thành nhiều file ở MVP.

---

## JudgeResultPublisher

Responsibility:

```text
JudgeResult
    ↓
JSON serialize
    ↓
RabbitMQ publish
    ↓
publisher confirm
```

Result message phải persistent.

Publish failure phải propagate về caller.

---

## JudgeJobConsumer

Flow:

```text
receive message
      ↓
parse JSON
      ↓
validate JudgeJob
      ↓
JudgeService.judge()
      ↓
JudgeResultPublisher.publish()
      ↓
publisher confirm
      ↓
ACK
```

Thứ tự bắt buộc:

```text
receive
→ judge
→ publish result confirmed
→ ACK job
```

Không được ACK trước khi result publish thành công.

### Invalid payload

```text
invalid JSON / JudgeJob
        ↓
DLQ
        ↓
ACK original
```

Không retry vô hạn.

### Infrastructure failure

Retry hữu hạn.

Sau khi hết retry:

```text
publish ERROR result
```

hoặc:

```text
DLQ
```

tùy loại lỗi.

MVP:

```text
prefetch = 1
```

---

# 12. `settings.py`

Đọc configuration:

```text
RabbitMQ
MinIO
MySQL sandbox
Judge
```

Ví dụ:

```text
RABBITMQ_URL

MINIO_ENDPOINT
MINIO_ACCESS_KEY
MINIO_SECRET_KEY
MINIO_BUCKET

MYSQL_HOST
MYSQL_PORT
MYSQL_ADMIN_USER
MYSQL_ADMIN_PASSWORD

JUDGE_PREFETCH
MAX_RESULT_ROWS
```

Không chứa logic kết nối hay business logic.

---

# 13. `main.py`

`main.py` là composition root.

Khởi tạo:

```text
Settings
   │
   ├── MinioStore
   ├── MySQLSandbox
   ├── MySQLExecutor
   ├── ResultComparator
   │
   ▼
JudgeService
   │
   ▼
RabbitMQ
```

Pseudo:

```python
settings = Settings()

storage = MinioStore(settings)

sandbox = MySQLSandbox(settings)

executor = MySQLExecutor(settings)

comparator = ResultComparator()

judge_service = JudgeService(
    storage=storage,
    sandbox=sandbox,
    executor=executor,
    comparator=comparator,
)

rabbitmq = RabbitMQ(...)

await rabbitmq.consume(
    judge_service.judge
)
```

Graceful shutdown:

```text
SIGINT / SIGTERM
      ↓
stop receiving new jobs
      ↓
finish/cleanup current job
      ↓
close RabbitMQ
      ↓
close resources
```

Log theo:

```text
jobId
submissionId
testCaseId
```

Không log nội dung SQL của user.

---

# 14. `__main__.py`

Chỉ là entry point:

```python
import asyncio

from .main import main

if __name__ == "__main__":
    asyncio.run(main())
```

Cho phép:

```bash
python -m seeql_judge
```

---

# 15. Testing

## Unit tests

### Domain

```text
test_models.py
test_comparator.py
```

Comparator test:

- Column mismatch.
- Row mismatch.
- Column ordering.
- Row ordering.
- Duplicate rows.
- NULL.
- Numeric normalization.

### Application

```text
test_judge_service.py
```

Dùng fake:

```text
FakeStorage
FakeSandbox
FakeExecutor
```

Test:

```text
RUN → sample only
SUBMIT → all tests

Accepted
Wrong Answer
Compile Error
Runtime Error
Timeout
Solution failure

SUBMIT → preview null
```

---

## Integration tests

### Storage

```text
MinIO
```

Test:

```text
get_text()
missing object
connection failure
```

### Database

Test:

```text
create sandbox
apply schema
truncate
apply seed
drop sandbox
```

Quan trọng:

```text
seed A
↓
truncate
↓
seed B
↓
không còn dữ liệu từ seed A
```

Test runner:

```text
SELECT      → allowed
INSERT      → denied
UPDATE      → denied
DELETE      → denied
DROP        → denied
ALTER       → denied
```

### Messaging

Test:

```text
consume
publish
publisher confirm
ACK
DLQ
```

---

## E2E

```text
RabbitMQ
   ↓
Judge Worker
   ↓
MinIO
   ↓
MySQL Sandbox
   ↓
Judge Result
   ↓
RabbitMQ
```

Test bằng một job thật.

---

# 16. Implementation phases

## Phase 1 — Project + Domain

### Commit 1

```text
build(judge): initialize worker project
```

- Python package.
- `pyproject.toml`.
- Dockerfile.
- Settings.
- Entry point.

### Commit 2

```text
feat(judge): add judge domain models
```

- Enums.
- JudgeJob.
- TestCaseInput.
- ResultSet.
- ExecutionResult.
- CaseResult.
- JudgeResult.
- Validation.

---

# Phase 2 — Comparator + Storage

### Commit 3

```text
feat(judge): compare SQL result sets
```

Implement comparator + unit tests.

### Commit 4

```text
feat(judge): load judge inputs from MinIO
```

Implement `MinioStore.get_text()`.

---

# Phase 3 — MySQL Sandbox

### Commit 5

```text
feat(judge): manage MySQL sandbox lifecycle
```

Implement:

```text
create
apply_schema
truncate
apply_seed
drop
```

Kiểm tra:

- Schema chỉ apply một lần.
- Truncate reset data giữa các tests.
- Sandbox drop khi thành công.
- Sandbox drop khi exception.
- Runner chỉ có SELECT.

---

# Phase 4 — SQL Executor

### Commit 6

```text
feat(judge): execute SQL queries with timeout
```

Implement:

- Execute.
- Fetch.
- Execution time.
- Timeout.
- Error mapping.
- Result limit.

---

# Phase 5 — Judge Flow

### Commit 7

```text
feat(judge): implement RUN and SUBMIT judging flow
```

Implement:

```text
load common inputs
create sandbox
apply schema once

for each test:
    truncate
    seed
    solution
    user
    compare

aggregate
drop sandbox
```

---

# Phase 6 — RabbitMQ

### Commit 8

```text
feat(judge): publish judge results to RabbitMQ
```

- Persistent message.
- Publisher confirm.
- Publish failure propagation.

### Commit 9

```text
feat(judge): consume and process judge jobs
```

- Manual ACK.
- `prefetch = 1`.
- Validation.
- DLQ.
- Finite retry.

Bắt buộc:

```text
receive
→ judge
→ publish confirmed
→ ACK
```

---

# Phase 7 — Bootstrap

### Commit 10

```text
feat(judge): wire worker bootstrap and graceful shutdown
```

- Dependency initialization.
- RabbitMQ connection.
- Signal handling.
- Graceful shutdown.
- Logging.

---

# Phase 8 — Backend integration

### Commit 11

```text
feat(backend): publish complete judge job payload
```

Backend tạo JudgeJob từ:

```text
submission
problem
schema
test cases
```

RUN:

```text
sample tests
```

SUBMIT:

```text
all tests
```

### Commit 12

```text
feat(backend): consume and persist judge results
```

Backend:

- Consume result.
- Update submission.
- Save verdict.
- Save passed/total cases.
- Save execution time.
- Cache/store RUN preview.
- Update ranking chỉ khi SUBMIT trong contest.

End-to-end:

```text
POST Run/Submit
    ↓
Backend publish job
    ↓
Judge Worker
    ↓
Backend consume result
    ↓
Update submission
    ↓
Frontend polling
```

---

# 17. Definition of Done

MVP hoàn thành khi:

```text
□ Worker không đọc/ghi catalog database.

□ Worker nhận đủ thông tin qua JudgeJob.

□ RUN chỉ chạy sample tests.

□ SUBMIT chạy toàn bộ tests.

□ Một job tạo một sandbox database.

□ Schema chỉ apply một lần cho mỗi job.

□ Mỗi test case bắt đầu bằng TRUNCATE.

□ Seed được apply lại sau TRUNCATE.

□ Dữ liệu test trước không leak sang test sau.

□ User SQL chạy bằng restricted runner.

□ User SQL chỉ có quyền SELECT.

□ Sandbox luôn được drop.

□ Comparator xử lý đúng ResultSet.

□ Query có timeout.

□ Solution failure → ERROR + verdict null.

□ User query failure → DONE + appropriate verdict.

□ RUN có preview.

□ SUBMIT không expose expected output.

□ Result publish confirmed trước ACK.

□ Invalid payload không retry vô hạn.

□ Worker graceful shutdown.

□ Run/Submit chạy end-to-end qua RabbitMQ.
```

---

# 18. Việc để sau MVP

Không đưa các phần sau vào MVP:

```text
Transactional outbox
Full idempotency / claim job
Immutable problem version
Delayed retry queue
Metrics / dashboard / alert
CPU/RAM isolation per job
Automatic orphan sandbox cleanup
Load testing
Chaos testing
Multiple SQL dialects
DML question type
DDL question type
Advanced comparison policies
```

Khi bổ sung `DML` hoặc `DDL`, chiến lược:

```text
1 job
→ apply schema once
→ TRUNCATE between tests
```

phải được đánh giá lại vì user SQL lúc đó có thể thay đổi dữ liệu hoặc schema.

Với `QuestionType.QUERY` hiện tại và runner chỉ có quyền `SELECT`, chiến lược reuse sandbox + truncate là phù hợp cho MVP.