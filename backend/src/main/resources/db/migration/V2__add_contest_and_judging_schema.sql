-- Submission table modifications are already present in V1

CREATE TABLE contest (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(300) NOT NULL,
    description TEXT NULL,
    mode VARCHAR(30) NULL,
    status VARCHAR(30) NOT NULL,
    visibility VARCHAR(20) NOT NULL,
    password VARCHAR(255) NULL,
    start_time DATETIME(6) NOT NULL,
    end_time DATETIME(6) NOT NULL,
    freeze_time DATETIME(6) NULL,
    created_by BIGINT NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    deleted_at DATETIME(6) NULL,
    CONSTRAINT pk_contest PRIMARY KEY (id),
    CONSTRAINT uk_contest_slug UNIQUE (slug),
    INDEX idx_contest_created_by (created_by),
    INDEX idx_contest_status_start (status, start_time),
    CONSTRAINT fk_contest_created_by FOREIGN KEY (created_by) REFERENCES users (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE contest_problem (
    id BIGINT NOT NULL AUTO_INCREMENT,
    contest_id BIGINT NOT NULL,
    problem_id BIGINT NOT NULL,
    label VARCHAR(10) NOT NULL,
    point INT NOT NULL DEFAULT 0,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_contest_problem PRIMARY KEY (id),
    CONSTRAINT uk_contest_problem UNIQUE (contest_id, problem_id),
    CONSTRAINT uk_contest_label UNIQUE (contest_id, label),
    INDEX idx_contest_problem_problem (problem_id),
    CONSTRAINT fk_contest_problem_contest FOREIGN KEY (contest_id) REFERENCES contest (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_contest_problem_problem FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT chk_contest_problem_point CHECK (point >= 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE contest_participant (
    id BIGINT NOT NULL AUTO_INCREMENT,
    contest_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'REGISTERED',
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_contest_participant PRIMARY KEY (id),
    CONSTRAINT uk_contest_participant UNIQUE (contest_id, user_id),
    INDEX idx_contest_participant_user (user_id),
    CONSTRAINT fk_contest_participant_contest FOREIGN KEY (contest_id) REFERENCES contest (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_contest_participant_user FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

CREATE TABLE contest_problem_result (
    id BIGINT NOT NULL AUTO_INCREMENT,
    contest_problem_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    accepted BOOLEAN NOT NULL DEFAULT FALSE,
    best_score INT NOT NULL DEFAULT 0,
    attempt_count INT NOT NULL DEFAULT 0,
    last_submit_at DATETIME(6) NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_contest_problem_result PRIMARY KEY (id),
    CONSTRAINT uk_contest_problem_user UNIQUE (contest_problem_id, user_id),
    INDEX idx_contest_problem_result_user (user_id),
    CONSTRAINT fk_contest_problem_result_problem FOREIGN KEY (contest_problem_id) REFERENCES contest_problem (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT fk_contest_problem_result_user FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT,
    CONSTRAINT chk_contest_problem_result_score CHECK (best_score >= 0),
    CONSTRAINT chk_contest_problem_result_attempts CHECK (attempt_count >= 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

ALTER TABLE submission
    ADD COLUMN contest_problem_id BIGINT NULL,
    ADD INDEX idx_submission_contest_problem (contest_problem_id),
    ADD CONSTRAINT fk_submission_contest_problem
        FOREIGN KEY (contest_problem_id) REFERENCES contest_problem (id)
        ON DELETE SET NULL ON UPDATE RESTRICT;

