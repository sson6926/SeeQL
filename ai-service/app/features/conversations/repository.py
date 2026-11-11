import json
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from uuid import uuid4


class Busy(Exception):
    pass


class Repository:
    """Short local transactions; never keep a connection open while awaiting HTTP."""
    def __init__(self, path: str):
        self.path = path

    @contextmanager
    def connect(self):
        conn = sqlite3.connect(self.path, timeout=5)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys=ON")
        try:
            with conn:
                yield conn
        finally:
            conn.close()

    def initialize(self):
        Path(self.path).parent.mkdir(parents=True, exist_ok=True)
        with self.connect() as db:
            db.execute("PRAGMA journal_mode=WAL")
            db.executescript((Path(__file__).resolve().parents[3] / "migrations/001_initial.sql").read_text())
            # Single-process MVP: previous running work cannot survive a restart.
            db.execute("UPDATE turns SET status='interrupted', error_code='service_restarted', finished_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE status='running'")
            db.execute("UPDATE llm_calls SET status='interrupted',error_code='service_restarted' WHERE status='running'")
            db.execute("UPDATE tool_executions SET status='interrupted' WHERE status='running'")

    def ready(self):
        with self.connect() as db:
            db.execute("SELECT version FROM schema_migrations").fetchone()

    def create(self, title, problem_id):
        cid = str(uuid4())
        with self.connect() as db:
            db.execute("INSERT INTO conversations(id,title,problem_id) VALUES(?,?,?)", (cid,title,problem_id))
        return self.get(cid)

    def list(self):
        with self.connect() as db:
            return [dict(r) for r in db.execute("SELECT * FROM conversations ORDER BY created_at DESC LIMIT 100")]

    def get(self, cid):
        with self.connect() as db:
            row = db.execute("SELECT * FROM conversations WHERE id=?", (cid,)).fetchone()
            return dict(row) if row else None

    def detail(self, cid):
        result = self.get(cid)
        if result is None:
            return None
        with self.connect() as db:
            result["turns"] = [dict(r) for r in db.execute("SELECT * FROM turns WHERE conversation_id=? ORDER BY rowid", (cid,))]
            for turn in result["turns"]:
                for key, table in (("messages","messages"), ("llm_calls","llm_calls"), ("tools","tool_executions")):
                    turn[key] = [dict(r) for r in db.execute(f"SELECT * FROM {table} WHERE turn_id=? ORDER BY rowid", (turn["id"],))]
                for msg in turn["messages"]:
                    if msg["tool_calls"]:
                        msg["tool_calls"] = json.loads(msg["tool_calls"])
                for tool in turn["tools"]:
                    tool["arguments"] = json.loads(tool["arguments"])
                    tool["result"] = json.loads(tool["result"]) if tool["result"] else None
        return result

    def delete(self, cid):
        with self.connect() as db:
            db.execute("BEGIN IMMEDIATE")
            if db.execute("SELECT 1 FROM turns WHERE conversation_id=? AND status='running'", (cid,)).fetchone():
                raise Busy()
            return db.execute("DELETE FROM conversations WHERE id=?", (cid,)).rowcount

    def reserve(self, cid, mode, content):
        tid = str(uuid4())
        try:
            with self.connect() as db:
                db.execute("INSERT INTO turns(id,conversation_id,mode) VALUES(?,?,?)", (tid,cid,mode))
                db.execute("INSERT INTO messages(turn_id,role,content) VALUES(?,?,?)", (tid,"user",content))
        except sqlite3.IntegrityError as exc:
            raise Busy() from exc
        return tid

    def history(self, cid):
        with self.connect() as db:
            turns = db.execute("SELECT id FROM turns WHERE conversation_id=? AND status='completed' ORDER BY rowid DESC LIMIT 100", (cid,)).fetchall()
            groups = []
            for t in turns:
                group = []
                for row in db.execute("SELECT * FROM messages WHERE turn_id=? ORDER BY id", (t["id"],)):
                    m = {"role":row["role"], "content":row["content"]}
                    if row["tool_calls"]:
                        m["tool_calls"] = json.loads(row["tool_calls"])
                    if row["tool_call_id"]:
                        m["tool_call_id"] = row["tool_call_id"]
                    group.append(m)
                groups.append(group)
            return groups  # newest whole turn first

    def message(self, tid, role, content, tool_calls=None, tool_call_id=None):
        with self.connect() as db:
            db.execute("INSERT INTO messages(turn_id,role,content,tool_calls,tool_call_id) VALUES(?,?,?,?,?)",
                       (tid,role,content,json.dumps(tool_calls) if tool_calls else None,tool_call_id))

    def finish(self, tid, status, error=None):
        with self.connect() as db:
            db.execute("UPDATE turns SET status=?,error_code=?,finished_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=? AND status='running'", (status,error,tid))

    def start_call(self, tid, model):
        call_id = str(uuid4())
        with self.connect() as db:
            db.execute("INSERT INTO llm_calls(id,turn_id,model) VALUES(?,?,?)", (call_id,tid,model))
        return call_id

    def finish_call(self, call_id, status, duration_ms, usage=None, reason=None, error=None):
        usage = usage or {}
        with self.connect() as db:
            db.execute("UPDATE llm_calls SET status=?,duration_ms=?,prompt_tokens=?,completion_tokens=?,total_tokens=?,finish_reason=?,error_code=? WHERE id=?",
                       (status,duration_ms,usage.get("prompt_tokens"),usage.get("completion_tokens"),usage.get("total_tokens"),reason,error,call_id))

    def start_tool(self, tid, tc):
        eid = str(uuid4())
        with self.connect() as db:
            db.execute("INSERT INTO tool_executions(id,turn_id,tool_call_id,name,arguments) VALUES(?,?,?,?,?)",
                       (eid,tid,tc["id"],tc["function"]["name"],json.dumps(tc["function"]["arguments"])))
        return eid

    def finish_tool(self, eid, status, result, duration_ms):
        with self.connect() as db:
            db.execute("UPDATE tool_executions SET status=?,result=?,duration_ms=? WHERE id=?", (status,json.dumps(result),duration_ms,eid))
