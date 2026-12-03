class AppError(Exception):
    def __init__(self, message: str, *, status_code: int = 400, code: str = "error"):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.code = code


class NotFoundError(AppError):
    def __init__(self, message: str, *, code: str = "not_found"):
        super().__init__(message, status_code=404, code=code)


class ConflictError(AppError):
    def __init__(self, message: str, *, code: str = "conflict"):
        super().__init__(message, status_code=409, code=code)


class DomainValidationError(AppError):
    def __init__(self, message: str, *, code: str = "validation_error"):
        super().__init__(message, status_code=422, code=code)


class PayloadTooLargeError(AppError):
    def __init__(self, message: str, *, code: str = "payload_too_large"):
        super().__init__(message, status_code=413, code=code)


class ServiceUnavailableError(AppError):
    def __init__(self, message: str, *, code: str = "service_unavailable"):
        super().__init__(message, status_code=503, code=code)


class ToolValidationError(DomainValidationError):
    def __init__(self, code: str, message: str):
        super().__init__(message, code=code)
