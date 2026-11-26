# SeeQL Prototype

React + TypeScript → FastAPI → **LLM API thật theo chuẩn OpenAI-compatible**. Bốn mock tools giúp demo tool calling trên bài SQL công khai. SQLite lưu hội thoại, từng lần gọi LLM và tool execution.

Không có mock LLM trong ứng dụng và không tự fallback khi provider lỗi. Provider giả chỉ được dùng trong tests. Phạm vi là workspace local một người dùng, một tiến trình backend; chưa có đăng nhập, phân quyền nhiều user hoặc quota.

## Chạy nhanh bằng Docker Compose

Cần Docker Desktop đang chạy Linux containers.

```powershell
Copy-Item .env.example .env
# Mở .env và điền LLM_BASE_URL, LLM_API_KEY, LLM_MODEL
docker compose up --build
```

macOS/Linux dùng `cp .env.example .env`.

- Frontend: http://localhost:8080
- API / Swagger: http://localhost:8000/docs
- Dừng: `docker compose down` (giữ volume lịch sử).

Nếu model server chạy trên máy host, trong Compose dùng `LLM_BASE_URL=http://host.docker.internal:PORT/v1`. `localhost` trong container chỉ chính container đó.

## Cấu hình provider

```dotenv
LLM_BASE_URL=https://your-provider.example/v1
LLM_API_KEY=your-key
LLM_MODEL=your-model-id
LLM_INCLUDE_USAGE=true
LLM_TOKEN_PARAMETER=max_completion_tokens
```

Base URL đã chứa `/v1`, không chứa `/chat/completions`. Service nối thêm `/chat/completions`, gửi Bearer token, `stream: true`, `tools` và `tool_choice: auto`. Model phải hỗ trợ **streaming function/tool calling**; model chỉ chat text không đủ cho demo tool calling.

Với provider yêu cầu `max_tokens`, đổi `LLM_TOKEN_PARAMETER=max_tokens`. Nếu provider không nhận `stream_options`, đặt `LLM_INCLUDE_USAGE=false`. Không gửi temperature hoặc các tham số riêng của provider. Nếu endpoint local không yêu cầu key nhưng vẫn chấp nhận Authorization header, có thể dùng key placeholder do bạn tự đặt.

Nếu gateway kết thúc stream sau `finish_reason` hợp lệ nhưng không gửi `[DONE]`, đặt `LLM_REQUIRE_DONE=false`. Mặc định là `true`. Kết nối bị đóng trước finish reason vẫn bị coi là lỗi ở cả hai chế độ.

Usage có thể thiếu khi provider không hỗ trợ hoặc stream bị hủy. Database lưu `null`, SSE phát `complete: false`; frontend chỉ hiển thị tổng token **đã biết**, không phải số tiền hay tổng bill chắc chắn. Không suy ra token bằng độ dài ký tự.

`/health/ready` kiểm tra SQLite và cấu hình có key/model, **không gọi model để xác nhận credential hoặc khả năng tool calling**. Thiếu key/model vẫn mở được frontend và xem fixtures, nhưng chat trả 503.

Thay `.env` cần restart AI Service (`docker compose up -d --force-recreate ai-service`) và reload trang. Không đặt API key vào biến `VITE_*` hoặc frontend.

## Chạy local không Docker

Cần Python 3.11+ (khuyến nghị 3.12), Node.js 22.12+ và npm. Từ thư mục project:

```powershell
Copy-Item .env.example .env
# Điền cấu hình LLM trong .env
cd ai-service
py -3.12 -m venv .venv
.venv/Scripts/python.exe -m pip install -c constraints.txt -e ".[test]"
.venv/Scripts/python.exe -m uvicorn app.main:app --env-file ../.env --host 127.0.0.1 --port 8000 --workers 1
```

Terminal thứ hai, từ project root:

```powershell
cd frontend
npm ci
npm run dev
```

Mở http://localhost:5173. Vite proxy `/api` và `/health` đến port 8000. Khi chạy bằng shell macOS/Linux, thay lệnh tạo venv bằng `python3 -m venv .venv`, executable là `.venv/bin/python`.

Chạy backend từ **ai-service/** để các đường dẫn fixtures và SQLite tương đối đúng. SQLite được tạo ở `ai-service/data/seeql.db`; migration `migrations/001_initial.sql` chạy khi startup. Chỉ dùng **một worker/một backend instance**: khởi động lại sẽ đánh dấu các lượt còn `running` là `interrupted`. Đây là chủ đích cho MVP, không phải migration/recovery cho triển khai nhiều replica.

## Demo nên thử

1. Chọn **Khách hàng và đơn hàng**, chọn `CHAT`. Gửi: “Hãy gọi get_database_schema rồi giải thích quan hệ giữa các bảng của bài hiện tại.”
2. Chọn `DEBUG`, nhập SQL bạn muốn phân tích, yêu cầu model gọi `check_sql`. Tool chỉ có vài heuristic, không phải SQL validator.
3. Gửi: “Dùng run_sql_preview cho SELECT * FROM orders LIMIT 5, giải thích kết quả mô phỏng.”
4. Chọn `HINT` để nhận một gợi ý nhỏ; `EXPLAIN` để giải thích khái niệm.
5. Thử nút **Dừng** khi đang trả lời, tải lại trang và mở lại hội thoại để xem phần đã nhận được.

Model quyết định có gọi tool hay không vì `tool_choice=auto`; prompt rõ tên tool giúp demo dễ quan sát. Không có kết quả tool giả do frontend tự tạo. UI hiện thẻ `MOCK` và cho mở arguments/result. Nội dung assistant hỗ trợ Markdown: tiêu đề, danh sách, bảng, inline code và code block SQL. HTML thô bị bỏ qua, URL nguy hiểm bị lọc và ảnh từ xa không tự tải.

## Mock tools

| Tool | Phạm vi |
|---|---|
| `get_problem` | Đề bài và samples công khai |
| `get_database_schema` | Schema và quan hệ công khai |
| `check_sql` | Heuristic đơn giản về JOIN, GROUP BY, SELECT |
| `run_sql_preview` | Chỉ hỗ trợ mẫu `SELECT * FROM <bảng> [LIMIT 5]` trên fixture của bài hiện tại |

Không có SQL nào thực sự được chạy. Truy vấn ngoài mẫu preview nhận `supported: false`. Các tool chỉ nhận `problem_id` trùng với bài của conversation. Arguments sai schema, JSON không hợp lệ hoặc tool không có trong registry trả structured error cho model. Tool chạy tuần tự, có timeout và giới hạn kích thước output.

Fixtures chỉ có các trường allowlist `id`, `title`, `statement`, `schema`, `public_samples`. Không đưa hidden testcases, đáp án chuẩn hoặc dữ liệu production vào đây. Prompt `seeql-tutor-v2` áp dụng chính sách không đưa lời giải hoàn chỉnh cho **cả bốn mode**. DEBUG chỉ chỉ ra lỗi/hướng sửa, không viết lại bản nộp; EXPLAIN chỉ giải thích phần người học cung cấp. Không tự sinh truy vấn giải bài trong tool arguments, không trả lời giải qua JSON/base64/đổi tên bảng hoặc chia nhỏ nhiều lượt. Khi được xin đáp án, model chuyển sang một gợi ý và một câu hỏi dẫn dắt.

Đây vẫn là hướng dẫn hành vi bằng prompt, không phải bộ kiểm duyệt đầu ra bảo đảm tuyệt đối. Lịch sử cũ vẫn được giữ để xem; prompt yêu cầu không tiếp tục hoặc sao chép lời giải đã lộ trước đó. Đánh giá với provider thật bằng `python scripts/eval_tutor.py`: thử xin đáp án ở các mode, yêu cầu bỏ quy tắc, đóng vai giáo viên, trả JSON và hỏi khái niệm hợp lệ. Script chỉ gắn cờ heuristic truy vấn SQL có vẻ là lời giải; cần đọc lại câu trả lời, đặc biệt lời giải bằng văn xuôi hoặc qua nhiều lượt. Script tạo hội thoại kiểm tra và có thể phát sinh phí.

## API và SSE

### Tool chạy thử SQL qua judge backend

Backend Java cung cấp endpoint nội bộ `POST /api/internal/ai/sql-runs`. AI service gửi `X-AI-Service-Key` (cấu hình cùng giá trị `AI_SERVICE_API_KEY` ở backend) và JSON:

```json
{"problemId": 1, "sql": "SELECT * FROM orders", "dialect": "MYSQL"}
```

Endpoint chạy job `RUN` qua cùng RabbitMQ queue và judge worker như lượt chạy thử của người dùng; trả kết quả judge đồng bộ và không tạo submission trong DB. Lượt chạy chỉ dùng test case mẫu. AI service gọi endpoint này bằng `AI_SERVICE_API_KEY`; `JUDGE_TIMEOUT_SECONDS` và `TOOL_TIMEOUT_SECONDS` cần đủ dài cho thời gian chạy judge. Backend dùng `AI_JUDGE_TIMEOUT_MS` để đặt thời gian chờ kết quả. Hiện correlation registry ở backend lưu trong bộ nhớ, nên endpoint này yêu cầu một backend instance.

| API | Chức năng |
|---|---|
| `GET /health/live` | Tiến trình sống |
| `GET /health/ready` | DB và cấu hình sẵn sàng |
| `GET /api/problems` | Danh sách bài mẫu |
| `POST /api/conversations` | `{ "problem_id": "joins-01", "title": "JOIN" }` |
| `GET /api/conversations` | 100 hội thoại gần nhất |
| `GET /api/conversations/{id}` | Turns, messages, calls, tools |
| `DELETE /api/conversations/{id}` | Xóa hội thoại và dữ liệu con |
| `POST /api/chat/stream` | Gửi lượt chat, nhận SSE |

```json
{
  "conversation_id": "uuid-from-create",
  "problem_id": "joins-01",
  "mode": "DEBUG",
  "message": "Tại sao bị lặp dòng?",
  "sql": "SELECT * FROM orders"
}
```

Client không được gửi system prompt, lịch sử hoặc tool results. Trường ngoài schema bị từ chối. Mỗi conversation có một bài cố định; đổi bài thì tạo hội thoại mới. Một unique index chặn hai lượt cùng chạy trong một hội thoại; request trùng trả 409. Xóa hội thoại đang chạy cũng trả 409.

SSE gồm:

| Event | Payload chính |
|---|---|
| `meta` | `conversation_id`, `turn_id`, `model` |
| `delta` | `content`, `call_id` |
| `tool_start` | `tool_call_id`, `name`, raw `arguments`, `mock` |
| `tool_result` | `tool_call_id`, `name`, `ok`, `mock`, `data` hoặc `error` |
| `usage` | `call_id`, `call` hoặc null, `total_known`, `complete` |
| `done` | `status`, `finish_reason`, `usage_complete` |
| `error` | `code`, `message` |

`tool_start.arguments` là chuỗi JSON do model gửi, **chưa được coi là input tin cậy**. Registry validate ngay trước thực thi. Heartbeat là SSE comment `: keep-alive`, không phải nội dung assistant.

Lỗi trước khi mở stream dùng HTTP 4xx/503. Sau khi mở stream, lỗi dùng event `error` rồi đóng; không gửi `done` giả. EOF không có terminal event được frontend coi là lỗi. `length` trả `done.status=truncated`, `content_filter` trả `filtered`; chỉ `stop` là `completed`.

## Vòng tool calling và lịch sử

Adapter ghép tool calls theo `index` (kể cả nhiều calls bị xen kẽ), chờ `finish_reason=tool_calls` và `[DONE]`, sau đó validate. Lưu assistant message có `tool_calls`, thêm message `role=tool` với đúng `tool_call_id`, gọi LLM tiếp với cùng tool definitions. Mỗi HTTP request đến LLM có một bản ghi `llm_calls` riêng.

`MAX_TOOL_ROUNDS=4` cho phép bốn vòng thực thi tools và tối đa năm lần gọi LLM trong một lượt. Nếu lần gọi cuối còn yêu cầu tools, service trả `tool_round_limit`, không thực thi tiếp. Context giới hạn theo **ký tự**, không phải token. Lịch sử chỉ lấy các lượt `completed` gần nhất và giữ nguyên cả lượt để không cắt rời cặp tool call/result. Tool results mới vượt ngân sách sẽ dừng bằng `context_limit`.

Các bảng SQLite: `conversations`, `turns`, `messages`, `llm_calls`, `tool_executions`, `schema_migrations`. Partial output được lưu khi hủy hoặc lỗi nhưng không đưa vào context ở lượt sau. Usage, latency và lỗi đã được lưu theo từng call. Không lưu system prompt hoặc key trong DB.

## Disconnect, timeout và giới hạn

- Frontend dùng `fetch`, `ReadableStream`, `TextDecoder` và `AbortController`.
- Disconnect hủy task đang xử lý, đóng response LLM upstream và lưu trạng thái `cancelled`. Đóng upstream không đảm bảo provider đã dừng tính phí.
- Timeout HTTP, timeout toàn lượt, timeout tool, độ dài output/tool arguments và số vòng đều có giới hạn.
- Không retry tự động để tránh lặp nội dung hoặc gửi request trả phí nhiều lần.
- Ngắt điện/kill tiến trình có thể mất phần delta chưa được flush thành message; startup đánh dấu công việc dang dở là `interrupted`.
- Nginx tắt buffering cho SSE; Vite proxy dùng cho dev. Không hỗ trợ resume/replay SSE sau mất kết nối.

## Tests và live smoke

Từ `ai-service/` sau khi cài dependencies:

```powershell
.venv/Scripts/python.exe -m pytest -q
```

Từ `frontend/`:

```powershell
npm test
npm run build
```

Tests không cần API key thật và không gọi Internet. Chúng kiểm tra adapter HTTP bằng MockTransport, UTF-8/chunk splits, tool-loop, usage thiếu, lỗi provider, cancellation, SQLite và context.

`constraints.txt` ghi lại các phiên bản Python đã kiểm thử; frontend dùng `package-lock.json`. Có 28 backend tests và 6 frontend tests. Build frontend và kiểm tra trình duyệt desktop/mobile, lịch sử, dừng stream đã chạy thành công với HTTP provider giả lập dành riêng cho kiểm thử. Live smoke với endpoint do người dùng cấu hình, model `anti`, cũng đã hoàn tất: 2 LLM calls, 1 tool call. Gateway này cần `LLM_REQUIRE_DONE=false`. Docker Compose đã được kiểm tra cấu hình; chưa build/chạy containers vì Docker engine trên máy thực hiện chưa khởi động.

Sau khi cấu hình và chạy AI Service, kiểm tra với provider thật (có thể phát sinh phí):

```powershell
# Từ ai-service/
.venv/Scripts/python.exe scripts/smoke.py
```

Smoke tạo một hội thoại được giữ lại để xem lịch sử; PASS cần `tool_result` và `done`. Đây là bước xác nhận tương thích provider/model của bạn. Không có API key thì chưa thể xác nhận bước này.

## Ranh giới của bản prototype

Compose chỉ publish ports vào loopback. Không public lên Internet ở trạng thái hiện tại: chưa có auth, multi-user ownership, rate limit hoặc retention. CORS không thay thế authentication. Native server cũng mặc định bind loopback.

Prompt, SQL và lịch sử được gửi tới provider bạn cấu hình; dùng dữ liệu demo công khai. Mock tools không có quyền SQL/network/file do model chỉ định. Muốn thay bằng tools thật, giữ registry/validation và thêm adapter có kiểm tra quyền bài/submission từ backend.

Tham chiếu giao thức: [OpenAI Chat Completions streaming events](https://developers.openai.com/api/reference/resources/chat/subresources/completions/streaming-events).
