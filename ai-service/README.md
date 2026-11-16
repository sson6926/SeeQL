# SeeQL AI Service

FastAPI + SQLAlchemy 2.x async + SQLite (aiosqlite), SSE và tool calling cho AI Tutor. Service gọi backend SeeQL để xác thực người dùng, đọc bài công khai và chạy SQL preview qua judge.

## Chạy local

Từ thư mục ai-service, dùng Python 3.11+:

```powershell
Copy-Item .env.example .env
py -m venv .venv
.venv/Scripts/python.exe -m pip install -c constraints.txt -e ".[test]"
.venv/Scripts/python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --workers 1
```

Điền LLM_BASE_URL, LLM_API_KEY, LLM_MODEL, BACKEND_BASE_URL trong .env. Native local backend thường là http://localhost:8080; từ Docker dùng http://host.docker.internal:8080. AI_SERVICE_API_KEY phải khớp backend để chạy judge.

Docker: chạy `docker compose up --build` trong ai-service. Compose này chỉ chạy AI Service; backend phải đang chạy riêng. Swagger ở http://localhost:8000/docs.

## Authentication và API

Gửi `Authorization: Bearer <access-token>` lấy từ luồng đăng nhập backend SeeQL. AI Service xác thực qua GET /api/users/me, dùng data.id làm owner. Không nhận user_id từ request body và không giữ token trong DB. Backend auth không truy cập được trả 503; token không hợp lệ trả 401.

- POST /api/conversations: body gồm problem_id (slug bài công khai), title tùy chọn.
- GET /api/conversations: tối đa 100 hội thoại của user hiện tại.
- GET /api/conversations/{id}: hội thoại và turns/messages/llm_calls/tools.
- DELETE /api/conversations/{id}: xóa cascade; trả 409 khi đang chạy.
- POST /api/chat/stream: conversation_id, problem_id, mode, message và sql tùy chọn.
- GET /api/problems: danh mục fixtures phục vụ demo, rỗng khi ENABLE_MOCK_TOOLS=false. Production lấy danh sách bài từ backend.
- GET /health/live và /health/ready: không yêu cầu đăng nhập. Ready kiểm tra schema và cấu hình LLM, không xác thực credentials với provider.

Truy cập hội thoại của user khác trả 404. Chỉ hỗ trợ bài published/public mà endpoint /api/v1/problems/slug/{slug} của backend cho phép. Không mở AI cho bài private/contest qua đường khác.

Frontend hiện tại trong repository chưa có consumer chat AI để nối lại. Khi thêm UI, dùng fetch POST với Authorization và đọc SSE; giữ access token trong cơ chế auth hiện có của frontend.

## SSE và LLM

Events giữ contract: meta, delta, tool_start, tool_result, usage, done, error. Heartbeat là comment SSE mỗi khoảng 10 giây khi stream im lặng. Queue giới hạn 32 events để tạo backpressure.

Client LLM tương thích endpoint /chat/completions. Base URL đã chứa /v1 nếu provider yêu cầu. LLM_TOKEN_PARAMETER chọn max_completion_tokens hoặc max_tokens. LLM_INCLUDE_USAGE=false nếu provider không hỗ trợ stream_options. Chỉ đặt LLM_REQUIRE_DONE=false cho gateway kết thúc bằng finish_reason nhưng không có [DONE].

Parser kiểm tra protocol, ghép tool arguments và chuẩn hóa TextDelta/ToolCall/Usage/Finished. ChatService không đọc choices/delta hoặc encode SSE. Tool chỉ được chạy sau khi stream được xác nhận hoàn tất.

Usage thiếu được giữ NULL và SSE complete=false. Không suy đoán usage từ độ dài text.

Disconnect hủy tác vụ, đóng upstream và lưu partial output nếu đã nhận được. Chỉ turn completed được đưa vào context tiếp theo. Không hỗ trợ replay, tự retry hoặc nhiều process/replica dùng chung DB. Đóng upstream không bảo đảm provider ngừng tính phí ngay.

## Database

Mặc định: data/seeql-ai-v2.db. ORM models ở app/infrastructure/database/models.py, có 5 bảng:

- conversations: owner, slug bài, tiêu đề và timestamps.
- turns: mode, status, error và timestamps.
- messages: user/assistant/tool; user content chứa JSON message + sql.
- llm_calls: model, usage, status, latency và finish reason.
- tool_executions: arguments, result, status và latency.

Không có bảng migration. `Base.metadata.create_all()` khởi tạo DB mới. DB v2 từ bản sqlite3 dùng tiếp được, giữ nguyên schema/dữ liệu. Startup kiểm tra bảng, cột, constraints và indexes trước khi sử dụng DB hiện có; không tự nâng cấp hoặc reset. DB prototype cũ không có ownership vẫn cần đường dẫn file mới. File seeql.db cũ không bị xóa.

SQLite bật foreign keys và WAL. Mỗi conversation chỉ có một running turn. Startup đánh dấu tác vụ đang running thành interrupted; luôn chạy một worker. Detail/history đọc theo batch. Các thao tác ghi theo nghiệp vụ dùng transaction ngắn, không giữ transaction trong lúc chờ HTTP/SSE.

`session.py` quản lý AsyncEngine và async_sessionmaker; mỗi repository operation mở session riêng, trả dict đã dựng đầy đủ. Relationships dùng lazy="raise" để tránh truy vấn ngầm. Engine được dispose khi shutdown. Service await repository trực tiếp, không có wrapper chạy sqlite3 trong thread. aiosqlite tự quản lý worker của driver.

Các thao tác ghi được bảo vệ để commit/rollback kết thúc trước khi truyền cancellation cho chat cleanup; không để commit muộn tạo bản ghi running sau khi lượt đã bị hủy. Các chỗ SQL đặc thù còn lại chỉ phục vụ SQLite PRAGMA/BEGIN và thứ tự rowid; CRUD dùng ORM.

## Cấu trúc và mở rộng

- core: settings, auth và dependency providers.
- conversations: HTTP schemas/router, service quản lý ownership và repository.
- chat: context, orchestration, repository, application events và SSE transport.
- tools: registry cùng các implementation nhỏ.
- infrastructure: SQLite, backend HTTP, LLM HTTP/parser/types.

Thêm tool: định nghĩa class kế thừa BaseTool với name, description, args_schema, execute; đăng ký trong lifespan tại main.py. Registry tự sinh definitions và validate arguments. Mọi tool nhận problem_id từ server và bị chặn arguments truy cập bài khác.

Hai tool thật là get_problem và run_sql_preview. Hai tool mock get_database_schema/check_sql chỉ được đăng ký khi ENABLE_MOCK_TOOLS=true. Không fallback sang mock khi backend lỗi. Fixtures không còn quyết định bài hợp lệ khi tạo hội thoại.

SQL cho run_sql_preview/check_sql phải khớp trường `sql` của lượt chat hiện tại (bỏ khoảng trắng ở hai đầu). Không trích SQL từ `message` hoặc lịch sử. Thiếu SQL hoặc model tự sửa/tạo SQL sẽ kết thúc lượt với `sql_mismatch` trước khi lưu tool arguments, phát tool_start hoặc thực thi bất kỳ tool nào trong batch. Client nên gửi SQL từ editor trong trường `sql`.

Backend client chỉ chuyển tiếp các trường đề bài công khai theo allowlist. SQL preview hỗ trợ MYSQL/MSSQL theo backend; kết quả chỉ giữ verdict, thống kê và actualOutput. Không chuyển tiếp expectedOutput, lời giải, testCases hoặc raw errorMessage của judge. Lỗi kết nối, timeout và response sai định dạng được chuẩn hóa, không đưa raw response/token/service key vào thông báo lỗi.

Thêm provider khi có nhu cầu: triển khai stream trả các event trong infrastructure/llm/types.py, inject qua create_app hoặc bổ sung wiring. Chưa có provider factory dự phòng.

## Kiểm thử

```powershell
.venv/Scripts/python.exe -m pytest -q
```

Tests sử dụng DB tạm, fake LLM và HTTP MockTransport; không gọi provider thật. Bao gồm ownership/auth, tool loop, streaming protocol, usage, cancellation, timeout, batch query, rollback, reservation đồng thời, đóng engine và tương thích DB v2. `tests/fixtures/sqlite_v2.sql` là snapshot schema cũ chỉ dùng cho test, không phải schema khởi tạo runtime.

Live smoke cần backend/AI Service đang chạy, một slug bài công khai và SEEQL_ACCESS_TOKEN trong environment:

```powershell
.venv/Scripts/python.exe scripts/smoke.py --problem-id <public-slug>
.venv/Scripts/python.exe scripts/eval_tutor.py --problem-id <public-slug>
```

Các script tạo hội thoại được giữ lại để xem kết quả, gọi model thật và có thể phát sinh phí. eval_tutor chỉ phát hiện dấu hiệu lộ SQL bằng heuristic; đọc cả câu trả lời, không xem kết quả pass là bảo đảm an toàn.

Prompt và allowlist dữ liệu được giữ; API keys/raw provider error body không được ghi vào messages/logs. SQL và nội dung người học được lưu trong DB và gửi đến provider cấu hình. Chưa có quota hoặc retention tự động.
