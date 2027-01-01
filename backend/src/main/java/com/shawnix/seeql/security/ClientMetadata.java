package com.shawnix.seeql.security;

import jakarta.servlet.http.HttpServletRequest;

public record ClientMetadata(String ipAddress, String userAgent) {
    private static final int MAX_IP_LENGTH = 45;
    private static final int MAX_UA_LENGTH = 512;

    public static ClientMetadata empty() {
        return new ClientMetadata(null, null);
    }

    public static ClientMetadata fromRequest(HttpServletRequest request) {
        if (request == null) {
            return empty();
        }
        String ip = extractIp(request);
        String ua = truncate(request.getHeader("User-Agent"), MAX_UA_LENGTH);
        return new ClientMetadata(ip, ua);
    }

    private static String extractIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            String first = forwarded.split(",")[0].trim();
            if (!first.isEmpty()) {
                return truncate(first, MAX_IP_LENGTH);
            }
        }
        String realIp = request.getHeader("X-Real-IP");
        if (realIp != null && !realIp.isBlank()) {
            return truncate(realIp.trim(), MAX_IP_LENGTH);
        }
        return truncate(request.getRemoteAddr(), MAX_IP_LENGTH);
    }

    private static String truncate(String value, int maxLength) {
        if (value == null) return null;
        String trimmed = value.trim();
        if (trimmed.isEmpty()) return null;
        return trimmed.length() <= maxLength ? trimmed : trimmed.substring(0, maxLength);
    }
}
