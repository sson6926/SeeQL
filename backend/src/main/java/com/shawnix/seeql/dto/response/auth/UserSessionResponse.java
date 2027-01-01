package com.shawnix.seeql.dto.response.auth;

import java.time.LocalDateTime;

public record UserSessionResponse(
        String familyId,
        boolean current,
        String browser,
        String os,
        String deviceType,
        String ipAddress,
        LocalDateTime createdAt,
        LocalDateTime lastActiveAt,
        LocalDateTime expiresAt
) {}
