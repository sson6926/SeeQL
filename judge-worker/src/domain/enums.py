from enum import StrEnum


class JobKind(StrEnum):
    RUN = "RUN"
    SUBMIT = "SUBMIT"


class QuestionType(StrEnum):
    QUERY = "QUERY"


class JudgeStatus(StrEnum):
    DONE = "DONE"
    ERROR = "ERROR"


class Verdict(StrEnum):
    ACCEPTED = "ACCEPTED"
    WRONG_ANSWER = "WRONG_ANSWER"
    TIME_LIMIT = "TIME_LIMIT"
    COMPILE_ERROR = "COMPILE_ERROR"
    RUNTIME_ERROR = "RUNTIME_ERROR"
