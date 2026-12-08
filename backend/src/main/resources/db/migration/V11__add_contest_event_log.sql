CREATE TABLE contest_event_log (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    contest_id BIGINT NOT NULL,
    type VARCHAR(100) NOT NULL,
    message VARCHAR(2000) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    INDEX idx_contest_event_log_lookup (contest_id, user_id, created_at, id),
    CONSTRAINT fk_contest_event_log_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_contest_event_log_contest FOREIGN KEY (contest_id) REFERENCES contest (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
