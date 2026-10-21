ALTER TABLE problem
    ADD COLUMN visibility VARCHAR(20) NOT NULL DEFAULT 'PUBLIC',
    ADD CONSTRAINT chk_problem_visibility CHECK (visibility IN ('PUBLIC', 'PRIVATE'));

CREATE INDEX idx_problem_visibility_status ON problem (visibility, status, deleted_at);

