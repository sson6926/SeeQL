# Thiết kế luồng Run và Submit cho SeeQL

> Phần backend của luồng QUERY đã được triển khai; máy chấm do người khác phát triển riêng.
> Xem [hướng dẫn backend và hợp đồng tích hợp worker](backend/docs/submissions.md),
> bao gồm báo lỗi dòng/cột SQL, quan hệ JPA, queue và outbox.
> Nội dung bên dưới giữ lại thiết kế gốc.

## Phạm vi và quyết định chính

Tài liệu này là **thiết kế đề xuất**, chưa phải chức năng đã triển khai. Cả chạy thử (`RUN`) và nộp bài chính thức (`SUBMIT`) đều tạo một dòng trong bảng `submission`, phân biệt bằng cột `kind`. MySQL của SeeQL là nguồn dữ liệu chính; Redis chỉ tăng tốc đọc trạng thái và giới hạn tần suất. SQL, schema, seed và output lớn nằm ở MinIO. RabbitMQ chuyển việc giữa backend và máy chấm. SQL của người dùng chỉ chạy trong database sandbox, không chạy trên MySQL chứa dữ liệu ứng dụng.

```mermaid
flowchart LR
    Client --> Backend
    Backend -->|lưu trạng thái và outbox| MySQL[(MySQL SeeQL)]
    Backend -->|lưu SQL| MinIO[(MinIO)]
    Backend -->|cache, rate limit| Redis[(Redis)]
    Outbox[Outbox publisher] -->|run / submit| RabbitMQ[(RabbitMQ)]
    MySQL --> Outbox
    RabbitMQ --> Worker[Judge worker]
    Worker -->|đọc key| MinIO
    Worker --> Sandbox[(DB sandbox)]
    Worker -->|result| RabbitMQ
    RabbitMQ -->|result| Backend
```

| Thành phần | Trách nhiệm |
| --- | --- |
| Backend | Xác thực, kiểm tra bài, lưu SQL, tạo bản ghi, publish job, nhận kết quả, cung cấp API. |
| MySQL SeeQL | Lưu Run/Submit, outbox và kết quả cuối cùng. |
| Redis | Rate limit; cache trạng thái/kết quả với TTL. Mất Redis không làm mất lịch sử. |
| RabbitMQ | Giữ ba queue công việc/kết quả và các dead-letter queue. |
| Worker | Tạo môi trường chấm cô lập, thực thi, so sánh đáp án, gửi kết quả. |
| MinIO | Lưu SQL, schema, seed và output lớn dưới object key. |
| DB sandbox | Nơi duy nhất thực thi SQL không tin cậy. Phải tách khỏi MySQL SeeQL. |

## Lưu trữ

### Bảng `submission`

Bảng hiện có các cột `id`, `user_id`, `problem_id`, `sql_query_key`, `dialect`, `status`, `verdict`, `ip_address`, `submitted_at`, `execution_time_ms`. Giữ tên bảng hiện tại để giảm thay đổi code, dù bảng chứa cả Run. Bổ sung tối thiểu:

| Cột | Kiểu gợi ý | Ý nghĩa |
| --- | --- | --- |
| `kind` | `VARCHAR(10) NOT NULL` | `RUN` hoặc `SUBMIT`; index cùng `user_id`, `submitted_at`. |
| `finished_at` | `DATETIME(6) NULL` | Thời điểm hoàn tất hoặc thất bại. |
| `failure_code` | `VARCHAR(50) NULL` | Mã lỗi hạ tầng khi `status = FAILED`. |
| `passed_count`, `total_count` | `INT NULL` | Tóm tắt số test; không trả thông tin test ẩn. |
| `result_key` | `VARCHAR(512) NULL` | Object MinIO cho output/chi tiết lớn, chủ yếu dùng cho Run. |

Ràng buộc `kind IN ('RUN','SUBMIT')`. Khóa chính `submission.id` là định danh duy nhất của một lần chấm, dùng xuyên suốt API, job và result. `status` dùng enum hiện có: `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`. `verdict` dùng enum hiện có: `ACCEPTED`, `WRONG_ANSWER`, `TIME_LIMIT_EXCEEDED`, `RUNTIME_ERROR`, `OUTPUT_LIMIT_EXCEEDED`. `COMPLETED` nghĩa là đã chấm xong, **kể cả khi verdict sai**; `FAILED` chỉ dành cho lỗi khiến không thể chấm. `PENDING`/`RUNNING` chưa có verdict.

Không lưu nguyên văn SQL trong MySQL: `sql_query_key` trỏ đến object MinIO, ví dụ `runs/{objectUuid}/query.sql` hoặc `submissions/{objectUuid}/query.sql`. UUID ở đây chỉ giúp đặt tên object trước khi DB cấp ID, **không phải ID của job** và không cần lưu thành cột riêng. Object phải được tạo trước khi job được publish. Nếu giao dịch DB thất bại sau khi upload, một tác vụ dọn object mồ côi sẽ xử lý. Có thể dùng `{submissionId}` trong object key nếu đổi quy trình sang tạo dòng DB trước, rồi upload và cập nhật key trước khi publish.

### Outbox

Thêm bảng `judge_outbox` gồm `id`, `submission_id`, `routing_key`, `payload_json`, `created_at`, `published_at`, `attempt_count`, `last_error`; đặt unique cho `submission_id` nếu mỗi lần chấm chỉ tạo một job. Backend tạo `submission(PENDING)` và outbox **trong cùng giao dịch MySQL**. Publisher gửi message, chờ broker confirm rồi đánh dấu outbox đã publish. Nếu backend chết giữa hai bước, publisher có thể gửi lại; consumer dùng `submission_id` và trạng thái DB để xử lý lặp an toàn. Outbox cũng áp dụng cho Run vì Run là dữ liệu cần khôi phục được.

`submissionId` chống xử lý lặp **sau khi đã tạo dòng DB**. Nó không giải quyết trường hợp client gọi POST, backend đã tạo dòng nhưng response bị mất và client gửi lại POST: lúc đó có thể sinh hai ID. Nếu cần chặn trường hợp này, cho client gửi `Idempotency-Key` và lưu unique theo `(user_id, kind, idempotency_key)`; đây là khóa của HTTP request, tách khỏi định danh job và chỉ bổ sung khi có yêu cầu chống nộp lặp ở API.

### Dữ liệu chấm bất biến

Job cần tham chiếu đúng bộ schema/test/solution tại thời điểm nhận bài. Ghi `schemaKey`, `solutionQueryKey` và danh sách `testCases` **trực tiếp trong payload** để worker không phải đọc thêm một file manifest. Hiện `Schema` và `TestCase` có MinIO key nhưng chưa có cơ chế version/snapshot; nếu giáo viên ghi đè cùng một object key lúc job đang chờ, kết quả có thể thay đổi. Vì vậy các key trong payload phải trỏ tới object bất biến theo phiên bản. `Problem.solutionQueryKey` có thể dùng để chạy truy vấn chuẩn trên cùng seed; hợp đồng so sánh kết quả cho `STORED_PROCEDURE` cần định nghĩa riêng trước khi chấm loại bài đó.

## RabbitMQ và payload

Một exchange direct `judge.jobs` định tuyến hai routing key `run.v1`, `submit.v1` tới hai queue `judge.run.v1`, `judge.submit.v1`. Exchange `judge.results` định tuyến `result.v1` tới `judge.result.v1`. Queue durable, message persistent, publisher confirms và consumer ACK thủ công. Mỗi queue có dead-letter queue tương ứng. Tách Run/Submit để giới hạn worker và ưu tiên Submit độc lập; có thể dùng cùng loại worker đọc cả hai queue.

Message giao việc có cùng hợp đồng; `kind` xác định quy tắc chấm. Ví dụ Submit:

```json
{
  "kind": "SUBMIT",
  "submissionId": 8801,
  "userId": 42,
  "problemId": 15,
  "dialect": "MYSQL",
  "questionType": "QUERY",
  "sqlQueryKey": "submissions/6d41cb0f-7617-4ba8-884c-c0d0ec3da85e/query.sql",
  "schemaKey": "problems/15/schema/v3.sql",
  "solutionQueryKey": "problems/15/solution/v2.sql",
  "testCases": [
    { "id": 101, "seedDataKey": "problems/15/tests/101/v2.sql", "isSample": true },
    { "id": 102, "seedDataKey": "problems/15/tests/102/v1.sql", "isSample": false }
  ],
  "timeLimitMs": 2000,
  "createdAt": "2026-09-13T14:30:00Z"
}
```

Với Run, `kind = RUN`, `submissionId` vẫn là ID của dòng trong bảng `submission`, `sqlQueryKey` nằm dưới `runs/`, và `testCases` chỉ chứa test mẫu (`isSample = true`). Với Submit, `testCases` chứa toàn bộ test. Danh sách ID và key có thể nằm trong message; không nhét **nội dung** SQL, schema, seed, đáp án hoặc output lớn vào RabbitMQ. Không gửi JWT hay thông tin đăng nhập database qua message.

Worker gửi **một kết quả cuối cùng** vào `judge.result.v1`:

```json
{
  "kind": "SUBMIT",
  "submissionId": 8801,
  "status": "COMPLETED",
  "verdict": "WRONG_ANSWER",
  "executionTimeMs": 134,
  "passedCount": 1,
  "totalCount": 2,
  "resultKey": null,
  "failureCode": null,
  "finishedAt": "2026-09-13T14:30:02Z"
}
```

Với lỗi hạ tầng, gửi `status = FAILED`, `verdict = null`, `failureCode` là mã như `SANDBOX_UNAVAILABLE` hoặc `MINIO_UNAVAILABLE`. Với SQL sai đáp án hoặc lỗi khi chạy SQL, gửi `status = COMPLETED` và verdict tương ứng. Chi tiết test ẩn không xuất hiện trong response cho người dùng; nếu cần lưu nội bộ, đặt ở object MinIO có quyền truy cập riêng.

Với Run, worker chạy SQL của user và `solutionQueryKey` trên **cùng một schema và seed** cho từng test mẫu. Worker lưu JSON kết quả chi tiết vào MinIO, ví dụ `runs/8801/result.json`, rồi gửi result message ngắn:

```json
{
  "kind": "RUN",
  "submissionId": 8801,
  "status": "COMPLETED",
  "verdict": "WRONG_ANSWER",
  "executionTimeMs": 42,
  "passedCount": 0,
  "totalCount": 1,
  "resultKey": "runs/8801/result.json",
  "failureCode": null,
  "finishedAt": "2026-09-13T14:30:02Z"
}
```

`GET /api/runs/{id}` lấy trạng thái từ MySQL, đọc `resultKey` và trả output của từng test mẫu. Ví dụ response khi Run đã chấm xong:

```json
{
  "id": 8801,
  "kind": "RUN",
  "status": "COMPLETED",
  "verdict": "WRONG_ANSWER",
  "executionTimeMs": 42,
  "cases": [
    {
      "testCaseId": 101,
      "verdict": "WRONG_ANSWER",
      "userOutput": {
        "columns": ["city", "total"],
        "rows": [["Hanoi", 12]],
        "rowCount": 1,
        "truncated": false
      },
      "expectedOutput": {
        "columns": ["city", "total"],
        "rows": [["Hanoi", 13]],
        "rowCount": 1,
        "truncated": false
      },
      "error": null,
      "executionTimeMs": 42
    }
  ]
}
```

`columns` và `rows` tách riêng để giữ đúng thứ tự cột và hỗ trợ tên cột trùng; giá trị SQL `NULL` là JSON `null`. `rowCount` là số dòng thực tế nếu worker biết được; `truncated` báo phần hiển thị đã bị giới hạn. Đặt giới hạn số dòng/byte trả cho UI, ví dụ 100 dòng và 256 KiB mỗi output, nhưng verdict phải được tính theo quy tắc chấm đầy đủ trong giới hạn tài nguyên, không so sánh riêng phần preview. Nếu câu SQL lỗi hoặc timeout, `userOutput = null`, `error` chứa mã và thông báo đã lọc thông tin nội bộ; `expectedOutput` có thể là `null` nếu worker không chạy được truy vấn chuẩn. Với Submit, không trả `expectedOutput` hay output của test ẩn.

Nếu cần hiển thị `RUNNING`, worker gửi thêm event `status = RUNNING` vào cùng result queue trước khi chấm. Backend chỉ nhận chuyển trạng thái `PENDING → RUNNING`; event kết quả cuối cùng vẫn là nguồn quyết định verdict. Nếu chưa cần tiến độ, có thể triển khai bản đầu với `PENDING → COMPLETED/FAILED`.

## Luồng Run

1. Client gọi `POST /api/problems/{problemId}/runs` với SQL và dialect. Backend xác thực, kiểm tra bài còn khả dụng, giới hạn độ dài SQL và rate limit theo user bằng Redis.
2. Backend tạo object key ngẫu nhiên, upload SQL lên MinIO, chốt danh sách key của schema/solution/test mẫu. Trong một transaction, tạo dòng `submission(kind=RUN, status=PENDING)` và dòng outbox chứa payload đã chốt. API trả `202 Accepted` cùng `submissionId`.
3. Outbox publisher gửi `judge.run.v1`. Worker ACK sau khi kết quả đã được RabbitMQ xác nhận nhận. Worker tạo DB sandbox mới, nạp schema/seed, chạy SQL và truy vấn chuẩn theo cùng điều kiện, thu verdict/output rồi xóa sandbox.
4. Backend consume `judge.result.v1`, tìm dòng bằng `submissionId`, kiểm tra `kind` và trạng thái, cập nhật DB trong transaction, sau đó ACK. Có thể cập nhật cache Redis sau commit.
5. Client đọc `GET /api/runs/{id}` hoặc nhận thông báo SSE/WebSocket. Nếu Redis sập, API đọc MySQL. Chỉ trả output của test mẫu.

## Luồng Submit

Các bước giống Run nhưng API là `POST /api/problems/{problemId}/submissions`, dòng DB có `kind=SUBMIT`, job vào `judge.submit.v1`, và `testCases` trong payload gồm tất cả test. API trả `202 Accepted`; client đọc `GET /api/submissions/{id}`. Chỉ trả verdict tổng, thời gian và số test đạt theo chính sách sản phẩm; không để lộ seed, truy vấn chuẩn hay output của test ẩn.

Lịch sử `GET /api/runs` luôn lọc `kind=RUN`; lịch sử `GET /api/submissions` luôn lọc `kind=SUBMIT`. Mọi endpoint lấy theo ID phải kiểm tra chủ sở hữu hoặc quyền quản trị, đồng thời kiểm tra `kind` để không trả nhầm loại bài.

## Độ tin cậy và xử lý lỗi

| Tình huống | Cách xử lý |
| --- | --- |
| Redis sập hoặc mất cache | Backend đọc MySQL; rate limit dùng phương án dự phòng phù hợp, không mất trạng thái Run/Submit. |
| Backend chết sau khi commit nhưng trước khi publish | Outbox còn `published_at = NULL`; publisher gửi lại khi khởi động. |
| Publish thành công nhưng chưa kịp đánh dấu outbox | Có thể gửi trùng; worker/result consumer dùng `submission_id` và trạng thái DB để bỏ qua hoặc hoàn tất an toàn. |
| Worker chết giữa lúc chấm | RabbitMQ giao lại job chưa ACK; sandbox cũ phải có cơ chế dọn và lần chấm mới phải cô lập. |
| Backend chết khi đang nhận result | Result chưa ACK sẽ được giao lại; chỉ cập nhật DB nếu bản ghi chưa ở trạng thái cuối. |
| Lỗi tạm thời MinIO/sandbox/broker | Retry hữu hạn với độ trễ; sau ngưỡng đưa vào DLQ và đánh dấu `FAILED` qua quy trình xử lý lỗi. |
| Job kẹt `PENDING`/`RUNNING` | Reconciler đối chiếu DB, outbox và thời hạn xử lý; không để bản ghi treo vô hạn. |

Mỗi lần thay đổi DB và ACK phải theo thứ tự **commit trước, ACK sau**. Không requeue vô hạn message có payload sai; đưa vào DLQ để kiểm tra. Worker phải đặt thời hạn cho cả job, không chỉ câu SQL. Giới hạn CPU, RAM, số dòng output, quyền SQL, mạng và thời gian sống sandbox. Worker không được có thông tin đăng nhập MySQL SeeQL.

Một job bị giao lặp có thể khiến hai worker chấm cùng `submissionId`. Bản đầu có thể chấp nhận phần tính toán dư và dùng cập nhật trạng thái có điều kiện để chỉ ghi một kết quả cuối. Nếu cần tránh chạy song song, bổ sung cơ chế claim/lease có thời hạn cho job; không dùng Redis cache đơn thuần làm nguồn quyết định kết quả.

## Vòng đời dữ liệu

Giữ Submit theo chính sách lịch sử bài nộp. Run thường nhiều hơn: đề xuất TTL lưu DB/MinIO 7–30 ngày, nhưng chỉ dọn dòng `RUN` đã ở trạng thái cuối và đã quá hạn. Xóa object SQL/result của Run theo key riêng sau khi dọn dòng; không xóa schema, seed hoặc solution dùng chung. Redis cache có TTL ngắn hơn, ví dụ vài phút đến vài giờ. Thời hạn cụ thể là quyết định sản phẩm, cần cấu hình được.

## Việc cần triển khai trong repository

1. Bổ sung `SubmissionKind`, các cột mới và index vào entity `Submission` cùng migration (repository hiện chỉ có `V1`; nếu đã có DB thực tế, dùng migration mới thay vì sửa migration đã chạy).
2. Xây API/service Run và Submit; `SubmissionController` hiện chưa triển khai. Thêm bảng outbox, publisher và result consumer với idempotency.
3. Khai báo RabbitMQ, Redis và worker trong Compose; Compose hiện chỉ có MySQL, MinIO và backend. Tạo DLQ, retry và giám sát queue lag.
4. Định nghĩa object key bất biến và quy tắc so sánh cho `QUERY`/`STORED_PROCEDURE`; triển khai worker cùng DB sandbox riêng.
5. Thêm test tích hợp cho publish lỗi, giao message lặp, worker chết, Redis mất dữ liệu, result đến muộn và phân quyền xem kết quả.
