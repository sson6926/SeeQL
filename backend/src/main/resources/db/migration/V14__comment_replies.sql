ALTER TABLE comment
    ADD COLUMN parent_id BIGINT NULL,
    ADD INDEX idx_comment_thread (problem_id, parent_id, created_at, id),
    ADD CONSTRAINT fk_comment_parent FOREIGN KEY (parent_id) REFERENCES comment (id) ON DELETE SET NULL;
