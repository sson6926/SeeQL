CREATE TABLE user_preferences (
    user_id BIGINT NOT NULL PRIMARY KEY,
    default_sql_engine VARCHAR(30) NULL,
    editor_font_size INT NOT NULL DEFAULT 14,
    editor_tab_size INT NOT NULL DEFAULT 4,
    editor_word_wrap BOOLEAN NOT NULL DEFAULT TRUE,
    editor_auto_uppercase BOOLEAN NOT NULL DEFAULT TRUE,
    editor_autocomplete BOOLEAN NOT NULL DEFAULT TRUE,
    editor_minimap BOOLEAN NOT NULL DEFAULT FALSE,
    theme_mode VARCHAR(16) NULL,
    default_ai_model VARCHAR(120) NULL,
    created_at DATETIME(6) NOT NULL,
    updated_at DATETIME(6) NOT NULL,
    CONSTRAINT fk_user_preferences_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
