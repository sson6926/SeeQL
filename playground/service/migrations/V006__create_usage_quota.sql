CREATE TABLE IF NOT EXISTS playground_quota_policy (
    id TINYINT UNSIGNED PRIMARY KEY,
    enabled TINYINT(1) NOT NULL DEFAULT 1,
    enforcement_mode VARCHAR(16) NOT NULL DEFAULT 'soft',
    default_monthly_limit_sec INT UNSIGNED NOT NULL DEFAULT 43200,
    min_session_sec INT UNSIGNED NOT NULL DEFAULT 300,
    idle_timeout_sec INT UNSIGNED NOT NULL DEFAULT 900,
    disconnect_grace_sec INT UNSIGNED NOT NULL DEFAULT 300,
    exempt_roles_json JSON NOT NULL,
    timezone VARCHAR(64) NOT NULL DEFAULT 'Asia/Ho_Chi_Minh',
    updated_by BIGINT NULL,
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO playground_quota_policy
    (id, enabled, enforcement_mode, default_monthly_limit_sec, min_session_sec,
     idle_timeout_sec, disconnect_grace_sec, exempt_roles_json, timezone)
VALUES
    (1, 1, 'soft', 43200, 300, 900, 300, JSON_ARRAY('admin', 'teacher'), 'Asia/Ho_Chi_Minh');

CREATE TABLE IF NOT EXISTS playground_user_quota_monthly (
    user_id BIGINT NOT NULL,
    period_ym CHAR(7) NOT NULL,
    used_sec INT UNSIGNED NOT NULL DEFAULT 0,
    bonus_sec INT UNSIGNED NOT NULL DEFAULT 0,
    override_limit_sec INT NULL,
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (user_id, period_ym),
    INDEX idx_quota_monthly_period_used (period_ym, used_sec DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE playground_session_history
    ADD COLUMN period_ym CHAR(7) NULL AFTER ended_at,
    ADD COLUMN billed_sec INT UNSIGNED NULL AFTER period_ym,
    ADD COLUMN billed_at DATETIME(3) NULL AFTER billed_sec,
    ADD INDEX idx_session_hist_user_unbilled (user_id, billed_at, ready_at),
    ADD INDEX idx_session_hist_unsettled (billed_at, ended_at, ready_at);
