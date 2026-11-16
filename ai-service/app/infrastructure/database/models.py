from sqlalchemy import CheckConstraint, ForeignKey, Index, Integer, Text, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

NOW = text("(strftime('%Y-%m-%dT%H:%M:%fZ','now'))")
TURN_STATES = "status IN ('running','completed','truncated','filtered','error','cancelled','interrupted')"
CALL_STATES = "status IN ('running','completed','error','cancelled','interrupted')"


class Base(DeclarativeBase):
    def as_dict(self):
        """Snapshot scalar columns while the session is open; never lazy-load."""
        return {c.key: getattr(self, c.key) for c in self.__table__.columns}


class Conversation(Base):
    __tablename__ = "conversations"
    __table_args__ = (Index("conversations_owner", "user_id", text("updated_at DESC")),)

    id: Mapped[str] = mapped_column(Text, primary_key=True)
    user_id: Mapped[str] = mapped_column(Text)
    problem_id: Mapped[str] = mapped_column(Text)
    title: Mapped[str] = mapped_column(Text)
    created_at: Mapped[str] = mapped_column(Text, server_default=NOW)
    updated_at: Mapped[str] = mapped_column(Text, server_default=NOW)
    turns: Mapped[list["Turn"]] = relationship(
        back_populates="conversation",
        lazy="raise",
        passive_deletes=True,
        cascade="all, delete-orphan",
    )


class Turn(Base):
    __tablename__ = "turns"
    __table_args__ = (
        CheckConstraint("mode IN ('CHAT','HINT','DEBUG','EXPLAIN')"),
        CheckConstraint(TURN_STATES),
        Index(
            "one_running_turn",
            "conversation_id",
            unique=True,
            sqlite_where=text("status='running'"),
        ),
        Index("turns_conversation", "conversation_id", "created_at"),
    )

    id: Mapped[str] = mapped_column(Text, primary_key=True)
    conversation_id: Mapped[str] = mapped_column(
        Text, ForeignKey("conversations.id", ondelete="CASCADE")
    )
    mode: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(Text, server_default="running")
    error_code: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[str] = mapped_column(Text, server_default=NOW)
    finished_at: Mapped[str | None] = mapped_column(Text)
    conversation: Mapped[Conversation] = relationship(
        back_populates="turns", lazy="raise"
    )
    messages: Mapped[list["Message"]] = relationship(
        back_populates="turn",
        lazy="raise",
        passive_deletes=True,
        cascade="all, delete-orphan",
    )
    llm_calls: Mapped[list["LLMCall"]] = relationship(
        back_populates="turn",
        lazy="raise",
        passive_deletes=True,
        cascade="all, delete-orphan",
    )
    tools: Mapped[list["ToolExecution"]] = relationship(
        back_populates="turn",
        lazy="raise",
        passive_deletes=True,
        cascade="all, delete-orphan",
    )


class Message(Base):
    __tablename__ = "messages"
    __table_args__ = (
        CheckConstraint("role IN ('user','assistant','tool')"),
        Index("messages_turn", "turn_id", "id"),
        {"sqlite_autoincrement": True},
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    turn_id: Mapped[str] = mapped_column(
        Text, ForeignKey("turns.id", ondelete="CASCADE")
    )
    role: Mapped[str] = mapped_column(Text)
    content: Mapped[str | None] = mapped_column(Text)
    tool_calls: Mapped[str | None] = mapped_column(Text)
    tool_call_id: Mapped[str | None] = mapped_column(Text)
    turn: Mapped[Turn] = relationship(back_populates="messages", lazy="raise")


class LLMCall(Base):
    __tablename__ = "llm_calls"
    __table_args__ = (
        CheckConstraint(CALL_STATES),
        CheckConstraint("prompt_tokens >= 0"),
        CheckConstraint("completion_tokens >= 0"),
        CheckConstraint("total_tokens >= 0"),
        CheckConstraint("duration_ms >= 0"),
        Index("calls_turn", "turn_id", "created_at"),
    )

    id: Mapped[str] = mapped_column(Text, primary_key=True)
    turn_id: Mapped[str] = mapped_column(
        Text, ForeignKey("turns.id", ondelete="CASCADE")
    )
    model: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(Text, server_default="running")
    prompt_tokens: Mapped[int | None] = mapped_column(Integer)
    completion_tokens: Mapped[int | None] = mapped_column(Integer)
    total_tokens: Mapped[int | None] = mapped_column(Integer)
    finish_reason: Mapped[str | None] = mapped_column(Text)
    error_code: Mapped[str | None] = mapped_column(Text)
    duration_ms: Mapped[int | None] = mapped_column(Integer)
    created_at: Mapped[str] = mapped_column(Text, server_default=NOW)
    turn: Mapped[Turn] = relationship(back_populates="llm_calls", lazy="raise")


class ToolExecution(Base):
    __tablename__ = "tool_executions"
    __table_args__ = (
        CheckConstraint(CALL_STATES),
        CheckConstraint("duration_ms >= 0"),
        Index("tools_turn", "turn_id"),
    )

    id: Mapped[str] = mapped_column(Text, primary_key=True)
    turn_id: Mapped[str] = mapped_column(
        Text, ForeignKey("turns.id", ondelete="CASCADE")
    )
    tool_call_id: Mapped[str] = mapped_column(Text)
    name: Mapped[str] = mapped_column(Text)
    arguments: Mapped[str] = mapped_column(Text)
    result: Mapped[str | None] = mapped_column(Text)
    status: Mapped[str] = mapped_column(Text, server_default="running")
    duration_ms: Mapped[int | None] = mapped_column(Integer)
    turn: Mapped[Turn] = relationship(back_populates="tools", lazy="raise")
