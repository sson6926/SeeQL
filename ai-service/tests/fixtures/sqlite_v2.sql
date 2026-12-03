CREATE TABLE conversations (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL, problem_id TEXT NOT NULL, title TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE turns (
 id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
 mode TEXT NOT NULL CHECK(mode IN ('CHAT','HINT','DEBUG','EXPLAIN')),
 status TEXT NOT NULL DEFAULT 'running' CHECK(status IN ('running','completed','truncated','filtered','error','cancelled','interrupted')),
 error_code TEXT, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')), finished_at TEXT
);
CREATE UNIQUE INDEX one_running_turn ON turns(conversation_id) WHERE status='running';
CREATE TABLE messages (
 id INTEGER PRIMARY KEY AUTOINCREMENT, turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 role TEXT NOT NULL CHECK(role IN ('user','assistant','tool')), content TEXT, tool_calls TEXT, tool_call_id TEXT
);
CREATE TABLE llm_calls (
 id TEXT PRIMARY KEY, turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 model TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'running' CHECK(status IN ('running','completed','error','cancelled','interrupted')),
 prompt_tokens INTEGER CHECK(prompt_tokens >= 0), completion_tokens INTEGER CHECK(completion_tokens >= 0),
 total_tokens INTEGER CHECK(total_tokens >= 0), finish_reason TEXT, error_code TEXT,
 duration_ms INTEGER CHECK(duration_ms >= 0), created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE tool_executions (
 id TEXT PRIMARY KEY, turn_id TEXT NOT NULL REFERENCES turns(id) ON DELETE CASCADE,
 tool_call_id TEXT NOT NULL, name TEXT NOT NULL, arguments TEXT NOT NULL, result TEXT,
 status TEXT NOT NULL DEFAULT 'running' CHECK(status IN ('running','completed','error','cancelled','interrupted')),
 duration_ms INTEGER CHECK(duration_ms >= 0)
);
CREATE INDEX conversations_owner ON conversations(user_id,updated_at DESC);
CREATE INDEX turns_conversation ON turns(conversation_id,created_at);
CREATE INDEX messages_turn ON messages(turn_id,id);
CREATE INDEX calls_turn ON llm_calls(turn_id,created_at);
CREATE INDEX tools_turn ON tool_executions(turn_id);
