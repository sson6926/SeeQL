package com.shawnix.seeql.dto.request.user;

import java.time.LocalDateTime;

public record UserFilter(
        String name,
        String role,
        LocalDateTime createdFrom,
        LocalDateTime createdTo,
        LocalDateTime updatedFrom,
        LocalDateTime updatedTo
) {
    public UserFilter(String role, LocalDateTime createdFrom, LocalDateTime createdTo,
                      LocalDateTime updatedFrom, LocalDateTime updatedTo) {
        this(null, role, createdFrom, createdTo, updatedFrom, updatedTo);
    }

    public static UserFilter empty() {
        return new UserFilter(null, null, null, null, null, null);
    }
}
