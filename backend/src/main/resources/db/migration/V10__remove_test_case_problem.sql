-- Repair legacy rows using the same MYSQL mapping introduced in V4.
UPDATE test_case tc
INNER JOIN problem_dialect pd ON pd.problem_id = tc.problem_id AND pd.dialect = 'MYSQL'
SET tc.dialect_id = pd.id
WHERE tc.dialect_id IS NULL;

-- Fail rather than discard test cases if any legacy row has no dialect.
-- Resolve such rows before retrying the migration. Existing non-null dialects
-- are authoritative for the owning problem.
ALTER TABLE test_case
    MODIFY COLUMN dialect_id BIGINT NOT NULL,
    DROP FOREIGN KEY fk_test_case_problem,
    DROP INDEX idx_test_case_problem_id,
    DROP COLUMN problem_id;
