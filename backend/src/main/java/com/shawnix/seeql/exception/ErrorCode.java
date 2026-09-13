package com.shawnix.seeql.exception;

import lombok.Getter;

@Getter
public enum ErrorCode {
    USER_EXISTED(409, "User existed"),
    USER_NOT_FOUND(404, "User not found"),
    INVALID_CREDENTIALS(401, "Email or password is incorrect"),
    INVALID_REFRESH_TOKEN(401, "Refresh token is invalid or expired; please log in again"),
    UNAUTHORIZED(401, "Authentication is required"),
    FORBIDDEN(403, "Access is denied"),
    ROLE_NOT_FOUND(404, "Role not found"),
    ROLE_EXISTED(409, "Role already exists"),
    ROLE_IN_USE(409, "Role is assigned to users"),
    CANNOT_DELETE_SELF(409, "You cannot delete your own account"),
    PROBLEM_ALREADY_IN_TOPIC(409, "Problem already belongs to topic"),
    PROBLEM_NOT_IN_TOPIC(404, "Problem does not belong to topic"),
    PROBLEM_NOT_FOUND(404, "Problem not found"),
    INVALID_SLUG(400, "Slug must contain letters or digits and must not exceed 300 characters"),
    SLUG_CONFLICT(409, "Slug already exists"),
    SCHEMA_NOT_FOUND(404, "Schema not found"),
    TEST_CASE_NOT_FOUND(404, "Test case not found"),
    TOPIC_NOT_FOUND(404, "Topic not found"),
    TOPIC_EXISTED(409, "Topic already exists"),
    LANGUAGE_NOT_SUPPORTED(404, "Language not supported"),
    MINIO_OPERATION_FAILED(500, "MinIO operation failed");


    private int code;
    private String message;
    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
}
