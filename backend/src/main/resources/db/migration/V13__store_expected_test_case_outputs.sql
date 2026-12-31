ALTER TABLE test_case
    ADD COLUMN expected_hash CHAR(64) NULL,
    ADD COLUMN expected_output_key VARCHAR(512) NULL;
