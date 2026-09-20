class JudgeError(Exception):
    """Base error for failures understood by the judge application."""


class StorageError(JudgeError):
    pass


class SandboxError(JudgeError):
    pass


class QuerySyntaxError(JudgeError):
    pass


class QueryTimeoutError(JudgeError):
    pass


class QueryRuntimeError(JudgeError):
    pass


class ResultLimitError(QueryRuntimeError):
    pass
