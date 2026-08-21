INSERT INTO users (
    id,
    name,
    email,
    password,
    created_at,
    updated_at
)
VALUES (
    1,
    'SeeQL System',
    'system@seeql.local',
    'LOGIN_DISABLED',
    CURRENT_TIMESTAMP(6),
    CURRENT_TIMESTAMP(6)
);

INSERT INTO user_role (user_id, role_id)
SELECT 1, id
FROM role
WHERE name = 'USER';
