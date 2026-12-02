from enum import StrEnum


class JobKind(StrEnum):
    RUN = "RUN"
    SUBMIT = "SUBMIT"


class QuestionType(StrEnum):
    QUERY = "QUERY"


class SqlDialect(StrEnum):
    MYSQL = "MYSQL"
    MSSQL = "MSSQL"


class JudgeStatus(StrEnum):
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"


class Verdict(StrEnum):
    ACCEPTED = "ACCEPTED"
    WRONG_ANSWER = "WRONG_ANSWER"
    TIME_LIMIT_EXCEEDED = "TIME_LIMIT_EXCEEDED"
    RUNTIME_ERROR = "RUNTIME_ERROR"
    OUTPUT_LIMIT_EXCEEDED = "OUTPUT_LIMIT_EXCEEDED"
