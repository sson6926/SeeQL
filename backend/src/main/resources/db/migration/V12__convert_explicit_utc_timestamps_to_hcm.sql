-- These columns were explicitly written as UTC by the previous Java code.
-- Do not shift contest schedules or BaseEntity timestamps: their old zone
-- depended on the JVM/host and cannot safely be inferred from DATETIME values.
UPDATE submission SET
    submitted_at = DATE_ADD(submitted_at, INTERVAL 7 HOUR),
    finished_at = DATE_ADD(finished_at, INTERVAL 7 HOUR),
    published_at = DATE_ADD(published_at, INTERVAL 7 HOUR);

UPDATE contest_problem_result SET
    last_submit_at = DATE_ADD(last_submit_at, INTERVAL 7 HOUR);

UPDATE refresh_tokens SET
    created_at = DATE_ADD(created_at, INTERVAL 7 HOUR),
    expires_at = DATE_ADD(expires_at, INTERVAL 7 HOUR),
    used_at = DATE_ADD(used_at, INTERVAL 7 HOUR),
    revoked_at = DATE_ADD(revoked_at, INTERVAL 7 HOUR);
