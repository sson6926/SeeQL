package com.shawnix.seeql.exception;

import com.shawnix.seeql.dto.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.MethodArgumentNotValidException;

@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(org.springframework.web.server.ResponseStatusException.class)
    ResponseEntity<ApiResponse<Void>> handleStatus(org.springframework.web.server.ResponseStatusException exception) {
        return ResponseEntity.status(exception.getStatusCode()).body(ApiResponse.<Void>builder()
                .code(exception.getStatusCode().value()).message(exception.getReason()).build());
    }
    @ExceptionHandler(org.springframework.http.converter.HttpMessageNotReadableException.class)
    ResponseEntity<ApiResponse<Void>> handleMalformedBody(Exception exception) {
        return ResponseEntity.badRequest().body(ApiResponse.<Void>builder()
                .code(400).message("Request body is missing or invalid").build());
    }

    @ExceptionHandler(org.springframework.web.multipart.MaxUploadSizeExceededException.class)
    ResponseEntity<ApiResponse<Void>> handleMaxUploadSize(Exception exception) {
        return ResponseEntity.status(413).body(ApiResponse.<Void>builder()
                .code(413).message("File size exceeds the maximum allowed limit").build());
    }

    @ExceptionHandler(org.springframework.security.access.AccessDeniedException.class)
    ResponseEntity<ApiResponse<Void>> handleAccessDenied(Exception exception) {
        return ResponseEntity.status(403).body(ApiResponse.<Void>builder()
                .code(403).message("Access is denied").build());
    }

    @ExceptionHandler(exception = RuntimeException.class)
    ResponseEntity<ApiResponse<String>> handleRuntimeException(RuntimeException exception) {
        org.slf4j.LoggerFactory.getLogger(GlobalExceptionHandler.class).error("Unhandled request failure", exception);
        return ResponseEntity.internalServerError().body(ApiResponse.<String>builder()
                .code(500).message("An unexpected error occurred").build());
    }

    @ExceptionHandler({org.springframework.dao.DataAccessException.class,
            org.springframework.transaction.TransactionException.class,
            org.springframework.security.authentication.AuthenticationServiceException.class})
    ResponseEntity<ApiResponse<String>> handleDatabaseFailure(RuntimeException exception) {
        org.slf4j.LoggerFactory.getLogger(GlobalExceptionHandler.class).error("Database operation failed", exception);
        return ResponseEntity.status(503).body(ApiResponse.<String>builder()
                .code(503).message("Service temporarily unavailable; please try again later").build());
    }

    @ExceptionHandler(exception = AppException.class)
    ResponseEntity<ApiResponse<String>> handlingAppException(AppException exception) {
        return ResponseEntity.status(exception.getErrorCode().getCode()).body(ApiResponse.<String>builder()
                .code(exception.getErrorCode().getCode())
                .message(exception.getErrorCode().getMessage())
                .data(exception.getErrorCode().getMessage())
                .build()
        );
    }

    @ExceptionHandler(exception = MethodArgumentNotValidException.class)
    ResponseEntity<ApiResponse<String>> handleValidationException(MethodArgumentNotValidException exception) {
        String message = exception.getBindingResult().getFieldErrors().stream()
                .findFirst()
                .map(fieldError -> fieldError.getDefaultMessage())
                .orElse("Validation failed");

        return ResponseEntity.badRequest().body(ApiResponse.<String>builder()
                .code(400)
                .message(message)
                .data(null)
                .build());
    }
}

