-- V4 mapped the legacy solution to MYSQL. Do not infer another dialect or
-- overwrite a different solution. Abort before changing data if manual review
-- is required (including soft-deleted problems).
DROP TEMPORARY TABLE IF EXISTS legacy_solution_guard;
CREATE TEMPORARY TABLE legacy_solution_guard (
    problem_id BIGINT NOT NULL,
    CONSTRAINT chk_legacy_solution_requires_manual_review CHECK (problem_id IS NULL)
);

INSERT INTO legacy_solution_guard (problem_id)
SELECT p.id
FROM problem p
LEFT JOIN problem_dialect pd ON pd.problem_id = p.id AND pd.dialect = 'MYSQL'
WHERE p.solution_query_key IS NOT NULL
  AND TRIM(p.solution_query_key) <> ''
  AND (
      pd.id IS NULL
      OR (
          TRIM(pd.solution_query_key) <> ''
          AND BINARY pd.solution_query_key <> BINARY p.solution_query_key
      )
  );

-- Recover legacy keys only when an existing MYSQL configuration has no solution.
UPDATE problem_dialect pd
INNER JOIN problem p ON p.id = pd.problem_id
SET pd.solution_query_key = p.solution_query_key
WHERE pd.dialect = 'MYSQL'
  AND TRIM(pd.solution_query_key) = ''
  AND p.solution_query_key IS NOT NULL
  AND TRIM(p.solution_query_key) <> '';

DROP TEMPORARY TABLE legacy_solution_guard;
ALTER TABLE problem DROP COLUMN solution_query_key;
