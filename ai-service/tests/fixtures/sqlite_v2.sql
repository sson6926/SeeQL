CREATE TABLE conversations (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL, problem_id TEXT NOT NULL, title TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE turns (
 id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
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
CREATE TABLE llm_models (
 id TEXT PRIMARY KEY,
 name TEXT NOT NULL,
 model_id TEXT NOT NULL,
 base_url TEXT NOT NULL,
 api_key TEXT NOT NULL,
 token_parameter TEXT NOT NULL DEFAULT 'max_completion_tokens' CHECK(token_parameter IN ('max_completion_tokens','max_tokens')),
 include_usage INTEGER NOT NULL DEFAULT 1 CHECK(include_usage IN (0, 1)),
 is_active INTEGER NOT NULL DEFAULT 1 CHECK(is_active IN (0, 1)),
 is_default INTEGER NOT NULL DEFAULT 0 CHECK(is_default IN (0, 1)),
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE UNIQUE INDEX one_default_model ON llm_models(is_default) WHERE is_default=1;
