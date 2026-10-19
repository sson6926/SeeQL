CREATE TABLE problem_dialect (
    id BIGINT NOT NULL AUTO_INCREMENT,
    problem_id BIGINT NOT NULL,
    dialect VARCHAR(30) NOT NULL,
    schema_content_key VARCHAR(512) NOT NULL,
    solution_query_key VARCHAR(512) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    CONSTRAINT pk_problem_dialect PRIMARY KEY (id),
    CONSTRAINT uk_problem_dialect UNIQUE (problem_id, dialect),
    INDEX idx_problem_dialect_problem (problem_id),
    CONSTRAINT fk_problem_dialect_problem FOREIGN KEY (problem_id) REFERENCES problem (id)
        ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT chk_problem_dialect_type CHECK (dialect IN ('MYSQL', 'MSSQL'))
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- Migrate existing MySQL data from problem and problem_schema into problem_dialect
INSERT INTO problem_dialect (problem_id, dialect, schema_content_key, solution_query_key, is_active, created_at, updated_at)
SELECT
    p.id,
    'MYSQL',
    ps.schema_content_key,
    COALESCE(p.solution_query_key, ''),
    TRUE,
    ps.created_at,
    ps.updated_at
FROM problem p
INNER JOIN problem_schema ps ON ps.problem_id = p.id;

-- Add dialect_id to test_case and link to problem_dialect
ALTER TABLE test_case
    ADD COLUMN dialect_id BIGINT NULL,
    ADD COLUMN order_index INT NOT NULL DEFAULT 0;

-- Backfill test_case.dialect_id based on problem_dialect for existing records
UPDATE test_case tc
INNER JOIN problem_dialect pd ON pd.problem_id = tc.problem_id AND pd.dialect = 'MYSQL'
SET tc.dialect_id = pd.id;

-- Update submission dialect check constraint to allow MSSQL
ALTER TABLE submission
    DROP CONSTRAINT chk_submission_dialect;

ALTER TABLE submission
    ADD CONSTRAINT chk_submission_dialect CHECK (dialect IN ('MYSQL', 'MSSQL'));

-- Add constraint and index for dialect_id in test_case
ALTER TABLE test_case
    ADD INDEX idx_test_case_dialect_id (dialect_id),
    ADD CONSTRAINT fk_test_case_dialect FOREIGN KEY (dialect_id) REFERENCES problem_dialect (id)
        ON DELETE CASCADE ON UPDATE RESTRICT;

