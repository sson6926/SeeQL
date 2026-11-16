# Kế hoạch refactor SeeQL AI Service

Trạng thái: đã triển khai refactor và chuyển persistence sang SQLAlchemy 2.x async + aiosqlite ngày 16/11/2026. Còn kiểm tra live với backend/LLM thật và Docker khi môi trường sẵn sàng.

### Kết quả triển khai

- 64 tests pass trên Python 3.14; một deprecation warning từ dependency Starlette/AnyIO.
- Ruff lint/format pass. Build wheel `seeql-ai-service` 0.2.0 thành công; wheel chỉ chứa models/session ORM, không còn connection.py/schema.sql runtime. Smoke CRUD từ wheel được giải nén độc lập đã pass.
- Đã kiểm tra đọc/ghi DB v2 cũ mà không đổi schema; rollback khi message insert lỗi, reservation đồng thời, cancellation trong transaction, không giữ session khi chờ LLM và dispose engine khi shutdown.
- Backend xác thực qua `GET /api/users/me` với Bearer access token; AI chỉ gọi endpoint bài công khai không kèm token admin.
- Frontend hiện chưa có consumer API chat AI; không thay đổi frontend. Luồng tạo/chat/đọc/xóa và phân quyền đã được kiểm tra qua TestClient/ASGI với backend/LLM giả.
- DB mới mặc định `data/seeql-ai-v2.db`; không đụng dữ liệu cũ. Nếu `.env` còn trỏ DB schema cũ, đổi `DATABASE_PATH` sang file mới.
- `ENABLE_MOCK_TOOLS=false` mặc định; fixtures chỉ phục vụ mock tools/demo khi bật rõ ràng.
- Disconnect được kiểm tra cả nhánh nhận `http.disconnect`, lỗi socket khi gửi response và cancellation lúc DB đang ghi.
- Docker engine chưa chạy; live smoke/eval chưa chạy vì cần backend, token đăng nhập, bài công khai và LLM thật. Script đã nhận `--problem-id` và `SEEQL_ACCESS_TOKEN`.

Điều chỉnh nhỏ khi triển khai: reserve turn trước khi đọc history để tránh context bị thay đổi bởi một lượt đồng thời. Nếu context quá lớn, API vẫn trả 413 và lưu turn với `error/context_limit`, không giữ khóa running.

### Checklist chuyển ORM

- [x] SQLAlchemy 2.x async + aiosqlite; cập nhật dependencies và constraints.
- [x] 5 typed ORM models, relationships lazy="raise", constraints/indexes và cascade.
- [x] AsyncEngine/session factory theo lifespan; một session ngắn cho mỗi thao tác repository.
- [x] ConversationRepository và ChatRepository dùng ORM; service/router await trực tiếp.
- [x] Transaction ghi được chờ hoàn tất commit/rollback trước khi lan truyền cancellation; bỏ ChatService.db và wrapper thread cho DB.
- [x] Batch queries giữ API, thứ tự rowid và JSON serialization hiện tại.
- [x] Metadata tạo DB mới; không thêm migration table hoặc tự sửa DB hiện có.
- [x] Test async, tương thích schema v2 và wheel smoke pass; cập nhật README.

## 1. Mục tiêu và phạm vi

Viết lại nội bộ `ai-service` theo feature để dễ hiểu, dễ kiểm thử và phù hợp MVP FastAPI + SQLite + SSE + tool calling. Có thể thay đổi cấu trúc code và schema khởi tạo; giữ những hành vi có giá trị đang tồn tại.

Các quyết định đã chốt:

- Giữ 5 bảng nghiệp vụ: `conversations`, `turns`, `messages`, `llm_calls`, `tool_executions`.
- Không có bảng migration. Dùng SQLAlchemy metadata để khởi tạo DB mới; giữ tương thích DB v2 đã tạo trước khi chuyển ORM.
- Chia repository theo công việc, không tạo một repository cho mỗi bảng.
- Giữ SQL người dùng trong JSON user message cùng câu hỏi.
- Giữ các trạng thái turn hiện tại và quy tắc chỉ dùng turn `completed` làm history.
- Một client LLM tương thích OpenAI; chưa triển khai provider thứ hai hoặc provider factory.
- Tách truyền SSE khỏi điều phối LLM/tools.
- Hội thoại thuộc về user đã xác thực; không tin `user_id` do client tự gửi.

Không thuộc phạm vi: replay SSE, tự động retry request/tool, idempotency key, retention tự động, prompt versioning, embeddings, audit mở rộng, vận hành nhiều instance dùng chung SQLite.

## 2. Cấu trúc đích

Lược bỏ `__init__.py` trong cây dưới đây; bổ sung các file package cần thiết khi triển khai.

```text
ai-service/
├── app/
│   ├── main.py
│   ├── core/
│   │   ├── config.py
│   │   ├── dependencies.py
│   │   └── auth.py
│   ├── features/
│   │   ├── conversations/
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   └── repository.py
│   │   ├── chat/
│   │   │   ├── router.py
│   │   │   ├── schemas.py
│   │   │   ├── service.py
│   │   │   ├── repository.py
│   │   │   ├── events.py
│   │   │   ├── streaming.py
│   │   │   └── context.py
│   │   ├── prompts/
│   │   │   └── templates.py
│   │   └── tools/
│   │       ├── base.py
│   │       ├── registry.py
│   │       ├── get_problem.py
│   │       ├── run_sql_preview.py
│   │       └── mock_tools.py
│   └── infrastructure/
│       ├── database/
│       │   ├── models.py
│       │   └── session.py
│       ├── backend/
│       │   └── client.py
│       └── llm/
│           ├── types.py
│           ├── client.py
│           └── stream_parser.py
├── fixtures/
│   └── problems.json
├── scripts/
│   ├── smoke.py
│   └── eval_tutor.py
├── tests/
│   ├── conftest.py
│   ├── test_conversations.py
│   ├── test_chat.py
│   ├── test_tools.py
│   ├── test_context.py
│   ├── test_llm.py
│   └── test_repository.py
└── pyproject.toml
```

## 3. Schema MVP

Timestamp là TEXT UTC theo định dạng thống nhất. Các foreign key nội bộ bật `ON DELETE CASCADE`. Các cột tùy chọn dùng NULL; kiểm tra giá trị role, mode, status bằng CHECK.

| Bảng | Các cột |
|---|---|
| `conversations` | `id TEXT PK`, `user_id TEXT NOT NULL`, `problem_id TEXT NOT NULL`, `title TEXT NOT NULL`, `created_at TEXT NOT NULL`, `updated_at TEXT NOT NULL` |
| `turns` | `id TEXT PK`, `conversation_id TEXT FK NOT NULL`, `mode TEXT NOT NULL`, `status TEXT NOT NULL`, `error_code TEXT NULL`, `created_at TEXT NOT NULL`, `finished_at TEXT NULL` |
| `messages` | `id INTEGER PK AUTOINCREMENT`, `turn_id TEXT FK NOT NULL`, `role TEXT NOT NULL`, `content TEXT NULL`, `tool_calls TEXT NULL`, `tool_call_id TEXT NULL` |
| `llm_calls` | `id TEXT PK`, `turn_id TEXT FK NOT NULL`, `model TEXT NOT NULL`, `status TEXT NOT NULL`, `prompt_tokens INTEGER NULL`, `completion_tokens INTEGER NULL`, `total_tokens INTEGER NULL`, `finish_reason TEXT NULL`, `error_code TEXT NULL`, `duration_ms INTEGER NULL`, `created_at TEXT NOT NULL` |
| `tool_executions` | `id TEXT PK`, `turn_id TEXT FK NOT NULL`, `tool_call_id TEXT NOT NULL`, `name TEXT NOT NULL`, `arguments TEXT NOT NULL`, `result TEXT NULL`, `status TEXT NOT NULL`, `duration_ms INTEGER NULL` |

Quy ước:

- `problem_id` tiếp tục chứa slug như API hiện tại. Chưa chuyển sang numeric ID; backend client resolve slug thành ID khi gọi judge.
- `user_id` là dạng chuỗi của định danh backend đã xác thực; không có foreign key xuyên database.
- `mode`: `CHAT`, `HINT`, `DEBUG`, `EXPLAIN`.
- Turn status: `running`, `completed`, `truncated`, `filtered`, `error`, `cancelled`, `interrupted`.
- LLM/tool status: `running`, `completed`, `error`, `cancelled`, `interrupted`.
- User content giữ JSON `{"message": "...", "sql": "..."}`; tool content là JSON kết quả/lỗi; assistant content là text.
- Giữ quy ước serialize arguments hiện tại trong đợt refactor; bảo toàn arguments không hợp lệ để chẩn đoán. Khóa hành vi decode trả API bằng test, tránh âm thầm đổi chuỗi thành object.
- Token chưa biết là NULL. Các token counts và duration không âm nếu có.
- `updated_at` cập nhật cùng transaction bắt đầu/kết thúc turn.

Index:

- `conversations(user_id, updated_at DESC)`.
- `turns(conversation_id, created_at)`.
- Unique partial index trên `turns(conversation_id) WHERE status = 'running'`.
- `messages(turn_id, id)`.
- `llm_calls(turn_id, created_at)`.
- `tool_executions(turn_id)`.

Không thêm `sequence_no` cho messages; dùng `ORDER BY id`. Với lượt chat, giữ thứ tự tạo bằng rowid nội bộ SQLite như hiện tại, không phụ thuộc timestamp duy nhất.

### Khởi tạo và dữ liệu cũ

SQLAlchemy `Base.metadata.create_all()` chỉ khởi tạo DB mới, không nâng cấp DB cũ. DB v2 dùng tiếp không cần đổi schema. Không tự xóa hoặc ghi đè DB đang có. Kiểm tra schema khi mở; nếu không tương thích, báo lỗi rõ và hướng dẫn cấu hình đường dẫn DB mới. Snapshot SQL v2 chỉ được giữ trong tests/fixtures để kiểm tra tương thích.

Health readiness kiểm tra các bảng/cột cần thiết bằng schema SQLite, thay cho truy vấn `schema_migrations`.

## 4. Trách nhiệm và hướng gọi

### Core và app lifecycle

- `main.py`: giữ `create_app()`, cấu hình lifespan, middleware, routes và health endpoints.
- `dependencies.py`: cung cấp các instance theo app; không có singleton toàn cục giữ nhầm settings giữa test/app.
- `auth.py`: tích hợp danh tính đã xác thực từ backend. Kiểm tra luồng JWT/gateway hiện tại trước khi chốt cơ chế, không tạo cơ chế đăng nhập thứ hai.
- HTTP clients tạo trong lifespan và đóng lúc shutdown. Không đặt service API key thành header mặc định dùng chung với LLM.
- `session.py`: AsyncEngine, async_sessionmaker, foreign keys, WAL, timeout và transaction ngắn; dispose engine khi shutdown.
- Repository dùng AsyncSession qua aiosqlite và service await trực tiếp. Không giữ session xuyên SSE. Bảo vệ commit/rollback trước khi truyền cancellation sang cleanup; bỏ wrapper SQLite chạy trong thread tại ChatService.

### Conversations

`router → service → repository/backend client`.

- Router xử lý HTTP và lấy current user.
- Service xác nhận bài tồn tại/được phép truy cập theo contract backend; điều phối tạo, đọc, xóa hội thoại.
- Repository luôn giới hạn truy vấn theo owner ở ranh giới truy cập hội thoại.
- Detail lấy dữ liệu theo batch: conversation, turns và ba nhóm con. Không query trong vòng lặp mỗi turn.
- Xóa hội thoại đang có turn running trả conflict; các bảng con xóa cascade.
- `/api/problems` hiện phụ thuộc fixture cần được xử lý riêng: khảo sát frontend trước, giữ luồng demo qua adapter fixture nếu còn dùng. Không để fixture giới hạn bài hợp lệ của production.

### Chat

- Router xác thực ownership, problem và request trước khi trả StreamingResponse.
- `context.py` dựng system prompt + history + user message/SQL; cắt theo nguyên lượt, giữ đủ cặp tool call/result.
- `service.py` quản lý vòng LLM → tools → LLM, giới hạn output/context/tool rounds, lưu trạng thái và phát event ứng dụng.
- `events.py` định nghĩa payload event; `streaming.py` encode SSE, bounded queue, heartbeat và truyền cancellation.
- Service quản lý finalization DB. Finish turn chỉ cập nhật khi status còn running để không ghi đè trạng thái đã hoàn tất.
- Khi disconnect/timeout, đóng upstream, dừng tool nếu có thể, hoàn tất trạng thái DB và giải phóng lượt đang chạy. Không tự retry judge vì có thể tạo công việc trùng ở backend.

Chat repository cung cấp thao tác theo nghiệp vụ:

- `start_turn`: tạo turn + user message + cập nhật conversation trong một transaction.
- `start_llm_call`, `complete_llm_call`: bắt đầu theo dõi; lưu assistant message và cập nhật call cùng transaction, kể cả partial output khi lỗi/cancel.
- `start_tool`, `complete_tool`: lưu trạng thái; khi có kết quả thì ghi tool message và tool execution cùng transaction.
- `finish_turn`: cập nhật turn + conversation; idempotent đối với trạng thái kết thúc.
- `history`: batch query, chỉ lấy completed turns và giữ thứ tự hiện tại.

Không giữ transaction trong lúc await HTTP hoặc chờ queue SSE.

### Tools và backend

- `base.py`: contract `name`, `description`, `args_schema`, `is_mock`, `execute`.
- Registry là nguồn duy nhất cho đăng ký, tool definitions, argument validation và dispatch; từ chối trùng tên.
- Mỗi tool kiểm tra giới hạn bài hiện tại bằng context do server cấp, không tin arguments từ model.
- Backend client đóng gói HTTP, timeout, headers và lỗi backend. Tool giữ mapping kết quả thành envelope thống nhất `ok/mock/data/error`.
- Giữ allowlist trường public; không chuyển solution/internal fields cho model.
- Hai mock tools giữ trong `mock_tools.py`; đăng ký rõ theo cấu hình/luồng demo, không tự fallback từ backend thật sang mock khi backend lỗi.

### LLM

- `client.py` quản lý request/upstream stream và đóng kết nối.
- `stream_parser.py` parse SSE, ghép fragmented/interleaved tool calls và validate protocol.
- `types.py` định nghĩa event `TextDelta`, `ToolCall`, `Usage`, `Finished` và lỗi chuẩn.
- Client trả event chuẩn; ChatService không truy cập trực tiếp `choices`, `delta` hoặc dùng accumulator của provider.
- Hoàn tất thu nhận và kiểm tra stream trước khi thực thi tool; vẫn thu usage nếu provider gửi sau finish reason.
- Giữ các tùy chọn tương thích hiện tại: token parameter, include usage, yêu cầu `[DONE]` và kiểm tra finish reason.

## 5. Contract cần giữ và thay đổi có chủ đích

Giữ trừ khi kiểm tra consumer cho thấy cần thay đổi:

- Routes chat/conversations, error codes và JSON payload hiện có.
- SSE events `meta`, `delta`, `tool_start`, `tool_result`, `usage`, `done`, `error`; thứ tự và payload tương ứng.
- Heartbeat, bounded queue, cancellation và timeout.
- Usage chưa đầy đủ không được thể hiện là tổng đã biết đầy đủ.
- Không ghi secrets hoặc raw provider error body vào response/log.
- Public-field allowlist, problem mismatch check và giới hạn kích thước kết quả tool.

Thay đổi có chủ đích: API hội thoại/chat yêu cầu danh tính xác thực và chỉ cho truy cập dữ liệu của owner; conversations có `user_id`, `updated_at`. Cần nối luồng auth frontend/backend cùng đợt trước khi coi tích hợp hoàn tất.

## 6. Các giai đoạn triển khai

### Giai đoạn 0 — Chốt contract và baseline

- [x] Đọc consumer frontend, backend auth và các test hiện có.
- [x] Chạy baseline test; ghi nhận lỗi đã tồn tại nếu có.
- [x] Chốt cách lấy user identity và quyền đọc problem.
- [x] Xác định `/api/problems` còn được dùng ở đâu.
- [x] Chọn đường dẫn DB mới cho schema mới; không reset DB cũ ngầm.

Đầu ra: danh sách contract cần giữ, thay đổi auth tích hợp và fixture policy rõ ràng.

### Giai đoạn 1 — Database và repositories

- [x] Tạo ORM `models.py`, `session.py` với 5 bảng, constraints và indexes; thay thế connection.py/schema.sql.
- [x] Viết hai repositories với transaction theo thao tác nghiệp vụ.
- [x] Batch query cho cả detail và history.
- [x] Thay readiness check và startup recovery; chỉ hỗ trợ một process.
- [x] Kiểm thử ownership queries, cascade, một running turn, thứ tự history và atomic writes.

### Giai đoạn 2 — Conversations và auth

- [x] Tách schemas/service/router; thêm current-user dependency.
- [x] Tích hợp xác thực theo contract backend đã khảo sát.
- [x] Kiểm tra quyền ở list/detail/delete/chat; lỗi truy cập không làm lộ dữ liệu user khác.
- [x] Xác nhận bài qua backend thay vì registry fixtures.
- [x] Đã kiểm tra frontend: chưa có consumer chat AI nên chưa cần sửa; README ghi contract auth cho tích hợp UI sau này.

### Giai đoạn 3 — Backend client và tools

- [x] Tách HTTP backend khỏi registry.
- [x] Tạo contract tool, registry và các tool cụ thể.
- [x] Sinh definitions từ registry, bỏ bảng TOOLS đăng ký song song.
- [x] Giữ error mapping, allowlist, problem scope và mock metadata.
- [x] Test bằng mock HTTP, không cần gọi judge thật để kiểm tra unit contract.

### Giai đoạn 4 — LLM adapter

- [x] Chuẩn hóa events và provider errors.
- [x] Chuyển parse/accumulate khỏi ChatService.
- [x] Test fragmented tool arguments, interleaved calls, missing usage, malformed/truncated stream và đóng upstream.
- [x] Giữ các trường hợp tương thích trong test_compat hiện có; có thể chuyển file test nhưng không bỏ coverage.

### Giai đoạn 5 — Chat orchestration và SSE

- [x] Chuyển context builder vào chat.
- [x] Viết lại service dùng event LLM chuẩn và các repository operations.
- [x] Tách streaming transport; giữ SSE contract.
- [x] Wire dependencies trong lifespan/create_app.
- [x] Test vòng tool, lỗi giữa stream, timeout, cancel trong LLM/tool và không khóa hội thoại sau khi kết thúc.

### Giai đoạn 6 — Tích hợp và dọn code cũ

- [x] Chạy toàn bộ suite sau các bước và khi tích hợp cuối.
- [ ] Smoke flow: đăng nhập → chọn bài → tạo chat → tool → câu trả lời → đọc lại → xóa.
- [x] Kiểm tra user khác không đọc/chat/xóa conversation của nhau.
- [x] Cập nhật README, `.env.example`, scripts và Docker packaging cho đường dẫn schema mới.
- [x] Bỏ code không còn dùng, thư mục migrations cũ và tham chiếu schema_migrations sau khi thay thế hoàn tất.
- [ ] Nếu có môi trường LLM live phù hợp, chạy eval_tutor và đọc câu trả lời; heuristic không phải bằng chứng bảo đảm không lộ đáp án.

## 7. Tiêu chí hoàn thành

- [x] DB mới chỉ có 5 bảng nghiệp vụ do ứng dụng định nghĩa; không có schema_migrations. SQLite có thể tự tạo bảng nội bộ như sqlite_sequence.
- [x] Không tạo provider dự phòng, retry framework hoặc domain layer không có nhu cầu.
- [x] ChatService không parse wire JSON của provider và không encode SSE.
- [x] ToolRegistry không trực tiếp gọi HTTP hoặc quản lý danh mục bài.
- [x] Mỗi conversation có owner; ownership được thực thi tại API và truy vấn dữ liệu.
- [x] SQL người dùng và cặp tool call/result được bảo toàn trong history.
- [x] Không có N+1 ở detail/history; số query không tăng theo từng turn trong phạm vi batch được hỗ trợ.
- [x] Cancellation đóng upstream, ghi trạng thái phù hợp và cho phép lượt tiếp theo chạy.
- [x] Test suite và smoke checks phù hợp đều pass; các kiểm tra live chưa chạy được ghi rõ.
- [x] Không xóa dữ liệu cũ hoặc thay đổi frontend contract ngoài những thay đổi đã ghi nhận.

## 8. Điểm cần xác minh khi bắt đầu

1. Backend hiện cho phép AI Service xác thực user bằng cách nào? Chọn theo luồng hiện có, không tin header user tự khai báo.
2. Bài private/contest có được dùng với AI không? Quyền xem bài cần do backend quyết định.
3. Frontend production còn dùng danh sách fixture hoặc mock tools không? Dựa vào consumer thực tế để giới hạn phần demo.

Các điểm trên được khảo sát từ code trước; chỉ hỏi lại nếu có quyết định sản phẩm chưa thể suy ra.
