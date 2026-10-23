ALTER TABLE submission
    ADD COLUMN judge_job_payload LONGTEXT NULL,
    ADD COLUMN published_at DATETIME(6) NULL;

DROP TABLE judge_outbox;

ALTER TABLE submission
DROP CHECK chk_submission_status,
    ADD CONSTRAINT chk_submission_status
        CHECK (status IN ('PENDING', 'RUNNING', 'COMPLETED', 'FAILED', 'INTERNAL_SERVER_ERROR'));
