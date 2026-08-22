package com.shawnix.seeql.exception;

import com.shawnix.seeql.dto.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.MethodArgumentNotValidException;

@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(exception = RuntimeException.class)
    ResponseEntity<ApiResponse<String>> handleRuntimeException(RuntimeException exception) {
        return ResponseEntity.badRequest().body(ApiResponse.<String>builder().code(400).data(exception.getMessage()).build());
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

