package com.shawnix.seeql.exception;

import lombok.Getter;

@Getter
public enum ErrorCode {
    USER_EXISTED(401, "User existed"),
    LANGUAGE_NOT_SUPPORTED(404, "Language not supported");


    private int code;
    private String message;
    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
}
