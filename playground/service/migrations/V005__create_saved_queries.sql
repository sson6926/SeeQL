CREATE TABLE IF NOT EXISTS playground_saved_query (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(120) NOT NULL,
    description VARCHAR(255) NOT NULL DEFAULT '',
    engine_id VARCHAR(32) NULL,
    dataset_key VARCHAR(64) NULL,
    sql_content MEDIUMTEXT NOT NULL,
    is_pinned TINYINT(1) NOT NULL DEFAULT 0,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    INDEX idx_saved_query_user (user_id, is_pinned DESC, updated_at DESC),
    INDEX idx_saved_query_user_dataset (user_id, dataset_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
