-- Preflight existing deployments before upgrading:
-- SELECT user_id, COUNT(*) FROM user_role GROUP BY user_id HAVING COUNT(*) > 1;
-- Resolve any duplicates explicitly; this migration never chooses or discards roles.
ALTER TABLE user_role ADD CONSTRAINT uk_user_role_user UNIQUE (user_id);
