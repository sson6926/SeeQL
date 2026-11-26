PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS schema_migrations(version INTEGER PRIMARY KEY);
CREATE TABLE IF NOT EXISTS conversations (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, problem_id TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS turns (
 id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
 mode TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'running', error_code TEXT,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')), finished_at TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS one_running_turn ON turns(conversation_id) WHERE status='running';
CREATE TABLE IF NOT EXISTS messages (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 role TEXT NOT NULL, content TEXT, tool_calls TEXT, tool_call_id TEXT
);
CREATE TABLE IF NOT EXISTS llm_calls (
 id TEXT PRIMARY KEY, turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 model TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'running',
 prompt_tokens INTEGER, completion_tokens INTEGER, total_tokens INTEGER,
 finish_reason TEXT, error_code TEXT, duration_ms INTEGER,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS tool_executions (
 id TEXT PRIMARY KEY, turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 tool_call_id TEXT NOT NULL, name TEXT NOT NULL, arguments TEXT NOT NULL,
 result TEXT, status TEXT NOT NULL DEFAULT 'running', duration_ms INTEGER
);
CREATE INDEX IF NOT EXISTS turns_conversation ON turns(conversation_id,created_at);
CREATE INDEX IF NOT EXISTS messages_turn ON messages(turn_id,id);
INSERT OR IGNORE INTO schema_migrations(version) VALUES (1);
