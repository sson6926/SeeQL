package com.shawnix.seeql.dto.request.user;

import java.time.LocalDateTime;

public record UserFilter(
        String role,
        LocalDateTime createdFrom,
        LocalDateTime createdTo,
        LocalDateTime updatedFrom,
        LocalDateTime updatedTo
) {
    public static UserFilter empty() {
        return new UserFilter(null, null, null, null, null);
    }
}
