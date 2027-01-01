CREATE TABLE IF NOT EXISTS playground_engine_setting (
    engine_id VARCHAR(32) PRIMARY KEY,
    ttl_minutes INT UNSIGNED NOT NULL,
    capacity INT UNSIGNED NOT NULL,
    memory_mb INT UNSIGNED NOT NULL,
    cpu_percent INT UNSIGNED NOT NULL,
    accepting_sessions TINYINT(1) NOT NULL DEFAULT 1,
    updated_by BIGINT NULL,
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT chk_engine_setting_ttl CHECK (ttl_minutes > 0),
    CONSTRAINT chk_engine_setting_capacity CHECK (capacity >= 1),
    CONSTRAINT chk_engine_setting_memory CHECK (memory_mb > 0),
    CONSTRAINT chk_engine_setting_cpu CHECK (cpu_percent > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
