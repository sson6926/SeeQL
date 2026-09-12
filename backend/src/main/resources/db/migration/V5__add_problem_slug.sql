ALTER TABLE problem ADD COLUMN slug VARCHAR(300) NULL;

-- Keep stable, unique URLs for all existing rows, including soft-deleted problems.
UPDATE problem SET slug = CONCAT('problem-', id) WHERE slug IS NULL;

ALTER TABLE problem
    MODIFY COLUMN slug VARCHAR(300) NOT NULL,
    ADD CONSTRAINT uk_problem_slug UNIQUE (slug);
