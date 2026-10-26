class JudgeError(Exception):
    """Base error for failures understood by the judge application."""


class StorageError(JudgeError):
    pass


class SandboxError(JudgeError):
    pass


class QueryRuntimeError(JudgeError):
    def __init__(self, message: str, *, line: int | None = None) -> None:
        super().__init__(message)
        self.line = line


class QuerySyntaxError(QueryRuntimeError):
    pass


class QueryTimeoutError(JudgeError):
    pass


class ResultLimitError(QueryRuntimeError):
    pass
