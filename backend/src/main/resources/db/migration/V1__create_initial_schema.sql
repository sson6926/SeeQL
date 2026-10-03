CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    deleted_at DATETIME(6) NULL,
    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uk_users_email UNIQUE (email)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE role (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    CONSTRAINT pk_role PRIMARY KEY (id),
    CONSTRAINT uk_role_name UNIQUE (name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE topic (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_topic PRIMARY KEY (id),
    CONSTRAINT uk_topic_name UNIQUE (name)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE problem (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(300) NOT NULL,
    content_key VARCHAR(512) NULL,
    question_type VARCHAR(30) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    status VARCHAR(30) NOT NULL,
    time_limit_ms BIGINT NOT NULL,
    solution_query_key VARCHAR(512) NULL,
    created_by BIGINT NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    deleted_at DATETIME(6) NULL,
    CONSTRAINT pk_problem PRIMARY KEY (id),
    CONSTRAINT uk_problem_slug UNIQUE (slug),
    INDEX idx_problem_created_by (created_by),
    CONSTRAINT fk_problem_created_by
        FOREIGN KEY (created_by) REFERENCES users (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT chk_problem_question_type
        CHECK (question_type IN ('QUERY', 'STORED_PROCEDURE')),
    CONSTRAINT chk_problem_difficulty
        CHECK (difficulty IN ('EASY', 'MEDIUM', 'HARD')),
    CONSTRAINT chk_problem_status
        CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED', 'DELETED')),
    CONSTRAINT chk_problem_time_limit
        CHECK (time_limit_ms > 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE user_role (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    CONSTRAINT pk_user_role PRIMARY KEY (id),
    CONSTRAINT uk_user_role UNIQUE (user_id, role_id),
    INDEX idx_user_role_role_id (role_id),
    CONSTRAINT fk_user_role_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_user_role_role
        FOREIGN KEY (role_id) REFERENCES role (id)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE problem_topic (
    id BIGINT NOT NULL AUTO_INCREMENT,
    problem_id BIGINT NOT NULL,
    topic_id BIGINT NOT NULL,
    CONSTRAINT pk_problem_topic PRIMARY KEY (id),
    CONSTRAINT uk_problem_topic UNIQUE (problem_id, topic_id),
    INDEX idx_problem_topic_topic_id (topic_id),
    CONSTRAINT fk_problem_topic_problem
        FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_problem_topic_topic
        FOREIGN KEY (topic_id) REFERENCES topic (id)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE problem_schema (
    id BIGINT NOT NULL AUTO_INCREMENT,
    problem_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    schema_content_key VARCHAR(512) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_problem_schema PRIMARY KEY (id),
    CONSTRAINT uk_problem_schema_problem UNIQUE (problem_id),
    CONSTRAINT fk_problem_schema_problem
        FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE test_case (
    id BIGINT NOT NULL AUTO_INCREMENT,
    problem_id BIGINT NOT NULL,
    seed_data_key VARCHAR(512) NULL,
    is_sample BOOLEAN NOT NULL DEFAULT FALSE,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_test_case PRIMARY KEY (id),
    INDEX idx_test_case_problem_id (problem_id),
    CONSTRAINT fk_test_case_problem
        FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE submission (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    problem_id BIGINT NOT NULL,
    sql_query_key VARCHAR(512) NOT NULL,
    dialect VARCHAR(30) NOT NULL,
    status VARCHAR(30) NOT NULL,
    verdict VARCHAR(40) NULL,
    ip_address VARCHAR(45) NULL,
    submitted_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    execution_time_ms BIGINT NULL,
    kind VARCHAR(10) NOT NULL,
    finished_at DATETIME(6) NULL,
    failure_code VARCHAR(50) NULL,
    passed_count INT NULL,
    total_count INT NULL,
    result_key VARCHAR(512) NULL,
    error_message VARCHAR(2000) NULL,
    error_line INT NULL,
    error_column INT NULL,
    CONSTRAINT chk_submission_kind CHECK (kind IN ('RUN', 'SUBMIT')),
    CONSTRAINT chk_submission_error_position CHECK ((error_line IS NULL OR error_line > 0) AND (error_column IS NULL OR error_column > 0)),
    CONSTRAINT chk_submission_counts CHECK (passed_count IS NULL OR (passed_count >= 0 AND passed_count <= total_count)),
    INDEX idx_submission_kind_user_time (user_id, kind, submitted_at),
    INDEX idx_submission_status_time (status, submitted_at),
    CONSTRAINT pk_submission PRIMARY KEY (id),
    INDEX idx_submission_user_submitted_at (user_id, submitted_at),
    INDEX idx_submission_problem_submitted_at (problem_id, submitted_at),
    INDEX idx_submission_user_problem (user_id, problem_id),
    CONSTRAINT fk_submission_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT fk_submission_problem
        FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT chk_submission_dialect
        CHECK (dialect IN ('MYSQL', 'POSTGRESQL')),
    CONSTRAINT chk_submission_status
        CHECK (status IN ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED')),
    CONSTRAINT chk_submission_verdict
        CHECK (verdict IS NULL OR verdict IN (
            'ACCEPTED',
            'WRONG_ANSWER',
            'TIME_LIMIT_EXCEEDED',
            'RUNTIME_ERROR',
            'OUTPUT_LIMIT_EXCEEDED'
        )),
    CONSTRAINT chk_submission_execution_time
        CHECK (execution_time_ms IS NULL OR execution_time_ms >= 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE judge_outbox (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    routing_key VARCHAR(30) NOT NULL,
    payload_json LONGTEXT NOT NULL,
    created_at DATETIME(6) NOT NULL,
    published_at DATETIME(6) NULL,
    next_attempt_at DATETIME(6) NOT NULL,
    attempt_count INT NOT NULL DEFAULT 0,
    last_error VARCHAR(1000) NULL,
    CONSTRAINT uk_judge_outbox_submission UNIQUE (submission_id),
    CONSTRAINT fk_judge_outbox_submission FOREIGN KEY (submission_id) REFERENCES submission(id) ON DELETE CASCADE,
    INDEX idx_outbox_pending (published_at, next_attempt_at)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE refresh_tokens (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    family_id VARCHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    token_hash VARCHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    created_at DATETIME(6) NOT NULL,
    expires_at DATETIME(6) NOT NULL,
    used_at DATETIME(6) NULL,
    revoked_at DATETIME(6) NULL,
    CONSTRAINT uk_refresh_token_hash UNIQUE (token_hash),
    INDEX idx_refresh_user (user_id),
    INDEX idx_refresh_family (family_id),
    INDEX idx_refresh_expiry (expires_at),
    CONSTRAINT fk_refresh_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

INSERT INTO role (name)
VALUES ('ADMIN'), ('TEACHER'), ('USER');

INSERT INTO users (id, name, email, password, created_at, updated_at)
VALUES (1, 'SeeQL System', 'system@seeql.local', 'LOGIN_DISABLED', CURRENT_TIMESTAMP(6), CURRENT_TIMESTAMP(6));

INSERT INTO user_role (user_id, role_id)
SELECT 1, id FROM role WHERE name = 'USER';

CREATE INDEX idx_users_active_created ON users (deleted_at, created_at);
CREATE INDEX idx_users_active_updated ON users (deleted_at, updated_at);
