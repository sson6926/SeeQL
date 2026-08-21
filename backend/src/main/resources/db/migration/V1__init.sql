-- =====================================================
-- USERS
-- =====================================================

CREATE TABLE IF NOT EXISTS `users`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID người dùng, khóa chính của bảng.',

    `name`       VARCHAR(255)
        COMMENT 'Tên người dùng.',

    `email`      VARCHAR(255)
        COMMENT 'Địa chỉ email của người dùng.',

    `password`   VARCHAR(255)
        COMMENT 'Mật khẩu đã được mã hóa của người dùng.',

    `avatar`     TEXT
        COMMENT 'Đường dẫn ảnh đại diện của người dùng.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo bản ghi.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật bản ghi gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo bản ghi.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật bản ghi gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là bản ghi chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu thông tin người dùng trong hệ thống.';


-- =====================================================
-- ROLES
-- =====================================================

CREATE TABLE IF NOT EXISTS `roles`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID vai trò, khóa chính của bảng.',

    `name`       VARCHAR(255)
        COMMENT 'Tên vai trò trong hệ thống.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo bản ghi.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật bản ghi gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo bản ghi.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật bản ghi gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là bản ghi chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu danh sách vai trò trong hệ thống.';


-- =====================================================
-- USER ROLES
-- =====================================================

CREATE TABLE IF NOT EXISTS `user_roles`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID bản ghi liên kết người dùng và vai trò.',

    `user_id`    BIGINT
        COMMENT 'ID người dùng.',

    `role_id`    BIGINT
        COMMENT 'ID vai trò được gán cho người dùng.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo bản ghi.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật bản ghi gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo bản ghi.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật bản ghi gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là bản ghi chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu quan hệ giữa người dùng và vai trò.';


-- =====================================================
-- SCHEMAS
-- =====================================================

CREATE TABLE IF NOT EXISTS `schemas`
(
    `id`             BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID schema, khóa chính của bảng.',

    `schema_content` TEXT
        COMMENT 'Nội dung schema cơ sở dữ liệu dùng cho bài tập SQL.',

    `creator_id`     BIGINT
        COMMENT 'ID người tạo schema.',

    `updater_id`     BIGINT
        COMMENT 'ID người cập nhật schema gần nhất.',

    `created_at`     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo schema.',

    `updated_at`     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật schema gần nhất.',

    `deleted_at`     TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là schema chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu schema cơ sở dữ liệu phục vụ các bài tập SQL.';


-- =====================================================
-- TOPICS
-- =====================================================

CREATE TABLE IF NOT EXISTS `topics`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID chủ đề, khóa chính của bảng.',

    `name`       VARCHAR(255)
        COMMENT 'Tên chủ đề bài tập.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo chủ đề.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật chủ đề gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo chủ đề.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật chủ đề gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là chủ đề chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu các chủ đề dùng để phân loại bài tập SQL.';


-- =====================================================
-- PROBLEMS
-- =====================================================

CREATE TABLE IF NOT EXISTS `problems`
(
    `id`              BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID bài tập, khóa chính của bảng.',

    `title`           VARCHAR(255)
        COMMENT 'Tiêu đề bài tập.',

    `content`         TEXT
        COMMENT 'Nội dung và yêu cầu của bài tập SQL.',

    `difficulty`      VARCHAR(50)
        COMMENT 'Độ khó của bài tập, ví dụ EASY, MEDIUM, HARD.',

    `status`          VARCHAR(50)
        COMMENT 'Trạng thái của bài tập.',

    `time_limit`      BIGINT
        COMMENT 'Giới hạn thời gian thực thi bài làm.',

    `memory_limit`    BIGINT
        COMMENT 'Giới hạn bộ nhớ khi thực thi bài làm.',

    `schema_id`       BIGINT
        COMMENT 'ID schema được sử dụng cho bài tập.',

    `solution_output` TEXT
        COMMENT 'Kết quả chuẩn dùng để so sánh với kết quả của người dùng.',

    `creator_id`      BIGINT
        COMMENT 'ID người tạo bài tập.',

    `updater_id`      BIGINT
        COMMENT 'ID người cập nhật bài tập gần nhất.',

    `created_at`      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo bài tập.',

    `updated_at`      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật bài tập gần nhất.',

    `deleted_at`      TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là bài tập chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu thông tin các bài tập SQL.';


-- =====================================================
-- TOPIC PROBLEMS
-- =====================================================

CREATE TABLE IF NOT EXISTS `topic_problems`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID bản ghi liên kết giữa chủ đề và bài tập.',

    `topic_id`   BIGINT
        COMMENT 'ID chủ đề.',

    `problem_id` BIGINT
        COMMENT 'ID bài tập.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo liên kết.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật liên kết gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo liên kết.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật liên kết gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là liên kết còn hiệu lực.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu quan hệ nhiều-nhiều giữa chủ đề và bài tập.';


-- =====================================================
-- TEST CASES
-- =====================================================

CREATE TABLE IF NOT EXISTS `test_cases`
(
    `id`         BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID test case, khóa chính của bảng.',

    `problem_id` BIGINT
        COMMENT 'ID bài tập mà test case thuộc về.',

    `seed_data`  TEXT
        COMMENT 'Dữ liệu khởi tạo database trước khi chạy bài làm.',

    `is_sample`  BOOLEAN DEFAULT FALSE
        COMMENT 'Đánh dấu test case có phải test mẫu hay không.',

    `creator_id` BIGINT
        COMMENT 'ID người tạo test case.',

    `updater_id` BIGINT
        COMMENT 'ID người cập nhật test case gần nhất.',

    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo test case.',

    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật test case gần nhất.',

    `deleted_at` TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là test case chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu các test case dùng để chấm bài SQL.';


-- =====================================================
-- SUBMISSIONS
-- =====================================================

CREATE TABLE IF NOT EXISTS `submissions`
(
    `id`             BIGINT AUTO_INCREMENT PRIMARY KEY
        COMMENT 'ID lần nộp bài, khóa chính của bảng.',

    `user_id`        BIGINT
        COMMENT 'ID người dùng thực hiện nộp bài.',

    `problem_id`     BIGINT
        COMMENT 'ID bài tập được nộp.',

    `sql_query`      TEXT
        COMMENT 'Câu SQL do người dùng submit.',

    `language`       VARCHAR(50)
        COMMENT 'Loại hoặc ngôn ngữ SQL được sử dụng.',

    `status`         VARCHAR(50)
        COMMENT 'Trạng thái xử lý của submission.',

    `verdict`        VARCHAR(50)
        COMMENT 'Kết quả chấm bài, ví dụ ACCEPTED, WRONG_ANSWER, ERROR hoặc TIME_LIMIT.',

    `ip`             VARCHAR(45)
        COMMENT 'Địa chỉ IP của người dùng tại thời điểm nộp bài.',

    `submitted_at`   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm người dùng nộp bài.',

    `execution_time` BIGINT
        COMMENT 'Thời gian thực thi bài làm.',

    `memory_used`    BIGINT
        COMMENT 'Dung lượng bộ nhớ sử dụng khi thực thi bài làm.',

    `creator_id`     BIGINT
        COMMENT 'ID người tạo bản ghi.',

    `updater_id`     BIGINT
        COMMENT 'ID người cập nhật bản ghi gần nhất.',

    `created_at`     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        COMMENT 'Thời điểm tạo bản ghi.',

    `updated_at`     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
        COMMENT 'Thời điểm cập nhật bản ghi gần nhất.',

    `deleted_at`     TIMESTAMP NULL
        COMMENT 'Thời điểm xóa mềm. Null nghĩa là submission chưa bị xóa.'
)
    ENGINE = InnoDB
    COMMENT = 'Lưu các lần nộp bài SQL và kết quả chấm bài.';
