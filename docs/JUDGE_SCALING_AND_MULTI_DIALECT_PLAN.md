# Kế hoạch mở rộng Kiến trúc Judge Worker & Hỗ trợ Đa Dialect (MySQL & MSSQL)

Tài liệu này chi tiết hóa toàn bộ kế hoạch tái cấu trúc và mở rộng hệ thống chấm bài (Judge System) của SeeQL nhằm đạt các mục tiêu:
1. **Khả năng mở rộng cao (High Scalability)**: Đóng gói Worker + Sandbox DB vào cùng 1 Pod (Sidecar Pattern) chạy hoàn toàn trên RAM (`tmpfs`), loại bỏ nút thắt DDL Lock contention trên Database dùng chung.
2. **Hỗ trợ Đa Dialect (MySQL & MSSQL / SQL Server)**: Mỗi bài tập có thể hỗ trợ nhiều ngôn ngữ truy vấn (**MySQL** và **MSSQL**), mỗi Dialect sở hữu bộ `schema.sql`, `solution.sql` và `seed_data` kiểm thử độc lập.
3. **Độc lập và linh hoạt môi trường**: Chạy đồng nhất trên cả **Docker Compose** (Local Dev) và **Kubernetes** (Production Auto-scaling qua KEDA).
4. **Triển khai theo commit nguyên tử (Atomic Commits)**: Từng bước thay đổi an toàn, dễ review và kiểm thử.

---

## 1. Kiến trúc tổng thể (Architecture Overview)

```mermaid
flowchart TD
    subgraph Client & Backend
        UI[Web Frontend] -->|Submit Query with Dialect| API[Backend Spring Boot]
        API -->|Transactional Outbox| DB[(SeeQL Main DB)]
        OutboxPoller[Outbox Dispatcher] -->|Read Outbox| DB
    end

    subgraph Messaging ["RabbitMQ (judge.jobs Direct Exchange)"]
        OutboxPoller -->|Publish| Ex[judge.jobs]
        Ex -->|Routing: run.mysql / submit.mysql| Q_MySQL[Queue: judge.*.mysql]
        Ex -->|Routing: run.mssql / submit.mssql| Q_MSSQL[Queue: judge.*.mssql]
        ExRes[judge.results Exchange] -->|Routing: result| Q_Result[Queue: judge.result]
    end

    subgraph Pod_MySQL ["Pod / Compose Service: MySQL Worker"]
        W_MySQL[Python Worker] <-->|127.0.0.1:3306| DB_MySQL[(MySQL Sandbox on tmpfs)]
    end

    subgraph Pod_MSSQL ["Pod / Compose Service: MSSQL Worker"]
        W_MSSQL[Python Worker] <-->|127.0.0.1:1433| DB_MSSQL[(MSSQL Express / Edge on tmpfs)]
    end

    Q_MySQL --> W_MySQL
    Q_MSSQL --> W_MSSQL

    W_MySQL -->|Publish Result| ExRes
    W_MSSQL -->|Publish Result| ExRes

    Q_Result -->|JudgeResultListener| API
```

---

## 2. Kế hoạch triển khai chi tiết theo từng Commit

### Phase 1: Database Migration & Backend Entity Refactoring

#### Commit 1: `feat(db): add problem_dialect table and migrate schema`
* **Mục tiêu**: Chuẩn hóa dữ liệu bài toán theo từng Dialect, xóa bỏ các trường phụ thuộc vào 1 DB duy nhất.
* **Thay đổi chi tiết**:
  * Cập nhật Enum `SqlDialect.java` trong Backend: Bổ sung `MSSQL` (thay vì Postgres):
    ```java
    public enum SqlDialect {
        MYSQL,
        MSSQL
    }
    ```
  * Tạo bảng mới `problem_dialect`:
    ```sql
    CREATE TABLE problem_dialect (
        id BIGINT PRIMARY KEY AUTO_INCREMENT,
        problem_id BIGINT NOT NULL,
        dialect VARCHAR(30) NOT NULL, -- MYSQL, MSSQL
        schema_content_key VARCHAR(512) NOT NULL,
        solution_query_key VARCHAR(512) NOT NULL,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        CONSTRAINT fk_problem_dialect_problem FOREIGN KEY (problem_id) REFERENCES problem(id),
        CONSTRAINT uk_problem_dialect UNIQUE (problem_id, dialect)
    );
    ```
  * Thêm cột `dialect_id` vào `test_case`:
    ```sql
    ALTER TABLE test_case ADD COLUMN dialect_id BIGINT NULL;
    ALTER TABLE test_case ADD CONSTRAINT fk_test_case_dialect FOREIGN KEY (dialect_id) REFERENCES problem_dialect(id) ON DELETE CASCADE;
    ```
  * Viết script migrate dữ liệu hiện tại:
    * Chuyển dữ liệu từ `problem.solution_query_key` và `problem_schema.schema_content_key` sang bản ghi mới trong `problem_dialect` với `dialect = 'MYSQL'`.
    * Cập nhật `test_case.dialect_id` trỏ tới bản ghi `problem_dialect` vừa tạo.
  * Dọn dẹp schema cũ:
    * Xóa foreign key và drop bảng `problem_schema`.
    * Xóa cột `solution_query_key` trong bảng `problem`.
    * Đặt `test_case.dialect_id` thành `NOT NULL`, xóa cột `problem_id` cũ trong `test_case`.

#### Commit 2: `feat(backend): introduce ProblemDialect entity and update relationships`
* **Mục tiêu**: Cập nhật domain model trong Spring Boot để phản ánh cấu trúc CSDL mới.
* **Thay đổi chi tiết**:
  * Tạo `com.shawnix.seeql.entity.ProblemDialect.java`.
  * Tạo repository `com.shawnix.seeql.repository.ProblemDialectRepository.java`.
  * Sửa `Problem.java`:
    * Xóa trường `solutionQueryKey`.
    * Thêm quan hệ `@OneToMany(mappedBy = "problem") private List<ProblemDialect> dialects = new ArrayList<>();`.
  * Sửa `TestCase.java`:
    * Thay trường `private Problem problem;` bằng `private ProblemDialect dialect;`.
    * Thêm trường `private Integer orderIndex = 0;`.
  * Xóa bỏ class `Schema.java` và `SchemaRepository.java`.

---

### Phase 2: Dynamic Routing & Submission Service Validation

#### Commit 3: `feat(backend): update JudgeBrokerConfig for dynamic dialect queues`
* **Mục tiêu**: Khai báo cấu trúc hàng đợi RabbitMQ theo từng dialect.
* **Thay đổi chi tiết**:
  * Sửa `JudgeBrokerConfig.java`:
    * Khai báo danh sách các dialect hỗ trợ: `MYSQL`, `MSSQL`.
    * Tự động sinh hàng đợi cho từng dialect theo mẫu:
      * Main Queue: `judge.run.<dialect>`, `judge.submit.<dialect>` (ví dụ: `judge.run.mysql`, `judge.run.mssql`)
      * DLQ: `judge.run.<dialect>.dlq`, `judge.submit.<dialect>.dlq`
      * Retry: `judge.run.<dialect>.retry`, `judge.submit.<dialect>.retry`
    * Giữ nguyên hàng đợi kết quả `judge.result` kết nối tới exchange `judge.results` với routing key `result`.

#### Commit 4: `feat(backend): validate dialect and route outbox events by dialect`
* **Mục tiêu**: Kiểm tra bài nộp có hỗ trợ dialect tương ứng không và bắn message tới đúng queue.
* **Thay đổi chi tiết**:
  * Sửa `SubmissionService.java`:
    * Lấy thông tin dialect config:
      ```java
      ProblemDialect dialectConfig = problemDialectRepository
          .findByProblem_IdAndDialectAndIsActiveTrue(problemId, submissionRequest.dialect())
          .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));
      ```
    * Lấy `schemaContentKey`, `solutionQueryKey` và `testCases` trực tiếp từ `dialectConfig`.
    * Cập nhật logic tạo `routingKey` trong Outbox Event:
      ```java
      String kind = submissionKind == SubmissionKind.RUN ? "run" : "submit";
      String routingKey = kind + "." + submissionRequest.dialect().name().toLowerCase(); // run.mysql hoặc run.mssql
      ```
  * Cập nhật Problem Detail Response:
    * Bổ sung danh sách `supportedDialects` để Frontend hiển thị selector ngôn ngữ tương ứng (`MYSQL`, `MSSQL`).

---

### Phase 3: Judge Worker Refactoring & Multi-Engine Support (MySQL & MSSQL)

#### Commit 5: `refactor(worker): generalize settings and decouple database connection`
* **Mục tiêu**: Loại bỏ các cấu hình fix cứng MySQL, biến worker thành generic runner nhận DB qua `127.0.0.1`.
* **Thay đổi chi tiết**:
  * Sửa `judge-worker/src/settings.py`:
    * Bổ sung enum/string `db_engine: str = "mysql"` (hỗ trợ `mysql`, `mssql`).
    * Thay `mysql_*` bằng các biến generic:
      * `sandbox_db_host: str = "127.0.0.1"`
      * `sandbox_db_port: int` (3306 cho MySQL, 1433 cho MSSQL)
      * `sandbox_db_admin_user: str`
      * `sandbox_db_admin_password: str`
      * `sandbox_db_name: str`
    * Đọc queue name linh hoạt từ biến môi trường (`RABBITMQ_RUN_QUEUE`, `RABBITMQ_SUBMIT_QUEUE`).

#### Commit 6: `refactor(worker): optimize MySQL sandbox for local sidecar execution`
* **Mục tiêu**: Điều chỉnh `MySQLSandbox` và `MySQLExecutor` để chạy tối ưu với MySQL cục bộ trên `localhost`.
* **Thay đổi chi tiết**:
  * Cập nhật `mysql_sandbox.py`: Kết nối tới `sandbox_db_host:sandbox_db_port`. Đơn giản hóa cơ chế tạo DB và dọn dẹp (tận dụng đặc tính sandbox cô lập riêng cho Pod).
  * Cập nhật `mysql_executor.py`: Đảm bảo xử lý connection timeout và resource constraints chính xác.
  * Áp dụng Factory Pattern trong `src/main.py` để inject đúng class sandbox/executor theo `settings.db_engine`.

#### Commit 7: `feat(worker): implement MSSQL sandbox and executor`
* **Mục tiêu**: Bổ sung hỗ trợ chính thức cho Microsoft SQL Server (MSSQL / T-SQL).
* **Thay đổi chi tiết**:
  * Thêm dependency driver kết nối MSSQL (ví dụ: `pymssql` hoặc `aioodbc` / `pyodbc` with FreeTDS/ODBC Driver 18). Khuyên dùng **`pymssql`** vì đóng gói sẵn thư viện C, không cần cài đặt phức tạp ODBC Driver của Microsoft trong Docker.
  * Tạo `infrastructure/database/mssql_sandbox.py` (triển khai protocol `SandboxManager`):
    * Quản lý sandbox: `CREATE DATABASE`, gán quyền restricted user, thực thi `schema.sql` (hỗ trợ batch separator `GO`).
    * Cơ chế truncate/clean tables giữa các test case trên MSSQL (`EXEC sp_MSforeachtable "ALTER TABLE ? NOCHECK CONSTRAINT all"`, `TRUNCATE`, ...).
  * Tạo `infrastructure/database/mssql_executor.py` (triển khai protocol `QueryExecutor`):
    * Thực thi query với timeout (sử dụng query timeout của `pymssql` hoặc `SET LOCK_TIMEOUT`).
    * Parse và bắt lỗi cú pháp T-SQL (`QuerySyntaxError`), lỗi runtime (`QueryRuntimeError`), lỗi timeout (`QueryTimeoutError`).
  * Viết unit tests cho MSSQL executor và comparator.

---

### Phase 4: Containerization & Deployment (Compose & Kubernetes)

#### Commit 8: `feat(docker): add compose configuration for multi-engine local testing`
* **Mục tiêu**: Thiết lập môi trường chạy thử cục bộ hoàn chỉnh bằng Docker Compose.
* **Thay đổi chi tiết**:
  * Cập nhật `docker-compose.yml`:
    * Khởi tạo `mysql-sandbox` container với `tmpfs: [/var/lib/mysql:rw,size=512m]`.
    * Khởi tạo `mssql-sandbox` container (dùng `mcr.microsoft.com/mssql/server:2022-latest` hoặc bản nhẹ `azure-sql-edge` cho ARM/Apple Silicon) với `tmpfs: [/var/opt/mssql:rw,size=1024m]`.
    * Service `judge-worker-mysql` dùng `network_mode: "service:mysql-sandbox"` $\to$ kết nối `127.0.0.1:3306`.
    * Service `judge-worker-mssql` dùng `network_mode: "service:mssql-sandbox"` $\to$ kết nối `127.0.0.1:1433`.
    * Đảm bảo môi trường local dev khởi động dễ dàng chỉ bằng `docker compose up`.

#### Commit 9: `feat(k8s): add deployment manifests and KEDA autoscaling per dialect`
* **Mục tiêu**: Cung cấp cấu hình production-ready cho Kubernetes.
* **Thay đổi chi tiết**:
  * Tạo thư mục `k8s/`:
    * `k8s/worker-mysql-deployment.yaml`: Pod gồm 2 container (Python Worker + MySQL sidecar gắn `emptyDir: { medium: Memory }`).
    * `k8s/worker-mssql-deployment.yaml`: Pod gồm 2 container (Python Worker + MSSQL sidecar gắn `emptyDir: { medium: Memory }`).
  * Thêm cấu hình **KEDA ScaledObject**:
    * Scale `worker-mysql` tự động theo queue length của `judge.run.mysql` và `judge.submit.mysql`.
    * Scale `worker-mssql` tự động theo queue length của `judge.run.mssql` và `judge.submit.mssql`.

---

## 3. Checklist xác minh & kiểm thử sau từng giai đoạn

| Giai đoạn | Tiêu chí nghiệm thu (Acceptance Criteria) |
| :--- | :--- |
| **Phase 1** | Migration chạy thành công; enum `SqlDialect` nhận diện `MYSQL` và `MSSQL`; backend khởi động bình thường với JPA relationships mới. |
| **Phase 2** | RabbitMQ dashboard hiển thị đầy đủ các queue theo dialect (`judge.run.mysql`, `judge.run.mssql`, ...). API submit trả về lỗi khi nộp bài với dialect chưa được kích hoạt. |
| **Phase 3** | Chạy toàn bộ test suite (`pytest`) của `judge-worker` pass 100% cho cả MySQL và MSSQL executor. |
| **Phase 4** | Chạy `docker compose up`, thực hiện nộp thử cả 2 bài tập (1 bài MySQL, 1 bài MSSQL) và nhận kết quả `ACCEPTED` / `WRONG_ANSWER` realtime về Web Frontend. |
