package com.shawnix.seeql.exception;

import lombok.Getter;

@Getter
public enum ErrorCode {
    USER_EXISTED(401, "User existed"),
    USER_NOT_FOUND(404, "User not found"),
    PROBLEM_NOT_FOUND(404, "Problem not found"),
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
