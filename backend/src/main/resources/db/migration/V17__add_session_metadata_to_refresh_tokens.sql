ALTER TABLE refresh_tokens
    ADD COLUMN ip_address VARCHAR(45) NULL AFTER family_id,
    ADD COLUMN user_agent VARCHAR(512) NULL AFTER ip_address,
    ADD COLUMN session_started_at DATETIME(6) NULL AFTER created_at,
    ADD COLUMN last_active_at DATETIME(6) NULL AFTER session_started_at;

UPDATE refresh_tokens
SET session_started_at = created_at,
    last_active_at = created_at
WHERE session_started_at IS NULL;

CREATE INDEX idx_refresh_user_active ON refresh_tokens (user_id, revoked_at, used_at, expires_at);
