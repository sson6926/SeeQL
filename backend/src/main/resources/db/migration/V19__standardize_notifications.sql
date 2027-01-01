-- Standardize notification table into a reusable cross-domain notification schema.
-- Preserves user_id FK and BaseEntity audit timestamps (created_at, updated_at),
-- adds title, polymorphic target (target_type, target_id, target_ref), atomic dedup_key, and read_at.

ALTER TABLE notification
    MODIFY COLUMN type VARCHAR(64) NOT NULL,
    MODIFY COLUMN message TEXT NOT NULL,
    ADD COLUMN title VARCHAR(255) NULL AFTER type,
    ADD COLUMN target_type VARCHAR(32) NULL AFTER message,
    ADD COLUMN target_id BIGINT NULL AFTER target_type,
    ADD COLUMN target_ref VARCHAR(300) NULL AFTER target_id,
    ADD COLUMN dedup_key VARCHAR(160) NULL AFTER target_ref,
    ADD COLUMN read_at DATETIME(6) NULL AFTER dedup_key;

UPDATE notification n
LEFT JOIN contest c ON c.id = n.contest_id
SET
    n.title = CASE n.type
        WHEN 'CONTEST_STARTING_SOON' THEN 'Kỳ thi sắp bắt đầu'
        WHEN 'CONTEST_STARTED' THEN 'Kỳ thi đã bắt đầu'
        WHEN 'CONTEST_REGISTERED' THEN 'Đăng ký kỳ thi thành công'
        WHEN 'CONTEST_ENDED' THEN 'Kỳ thi đã kết thúc'
        WHEN 'CONTEST_CANCELLED' THEN 'Kỳ thi đã bị hủy'
        WHEN 'CONTEST_RESCHEDULED' THEN 'Kỳ thi thay đổi lịch'
        WHEN 'CONTEST_RESULT_PUBLISHED' THEN 'Đã công bố kết quả kỳ thi'
        ELSE 'Thông báo hệ thống'
    END,
    n.target_type = IF(n.contest_id IS NOT NULL, 'CONTEST', NULL),
    n.target_id = n.contest_id,
    n.target_ref = c.slug,
    n.dedup_key = IF(n.contest_id IS NOT NULL, CONCAT(n.type, ':', n.contest_id), NULL),
    n.read_at = IF(n.is_read = TRUE, COALESCE(n.updated_at, n.created_at), NULL);

ALTER TABLE notification
    MODIFY COLUMN title VARCHAR(255) NOT NULL,
    DROP FOREIGN KEY fk_notification_contest,
    DROP INDEX uk_notification_user_contest_type,
    DROP COLUMN contest_id,
    DROP COLUMN is_read,
    ADD CONSTRAINT uk_notification_dedup UNIQUE (user_id, dedup_key),
    ADD INDEX idx_notification_unread (user_id, read_at, created_at),
    ADD INDEX idx_notification_target (target_type, target_id);
