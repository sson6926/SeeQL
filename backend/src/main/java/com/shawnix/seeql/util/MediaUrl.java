package com.shawnix.seeql.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class MediaUrl {
    private static volatile String publicPrefix = "/media";

    public MediaUrl(@Value("${app.media.public-url-prefix:/media}") String configuredPrefix) {
        publicPrefix = normalizePrefix(configuredPrefix);
    }

    public static String publicUrl(String objectKey) {
        if (objectKey == null || objectKey.isBlank()) {
            return null;
        }
        String trimmed = objectKey.trim();
        while (trimmed.startsWith("/")) {
            trimmed = trimmed.substring(1);
        }
        if (trimmed.isEmpty()) {
            return null;
        }
        return publicPrefix + "/" + trimmed;
    }

    private static String normalizePrefix(String prefix) {
        if (prefix == null || prefix.isBlank()) {
            return "/media";
        }
        String normalized = prefix.trim();
        while (normalized.endsWith("/") && normalized.length() > 1) {
            normalized = normalized.substring(0, normalized.length() - 1);
        }
        return "/".equals(normalized) ? "" : normalized;
    }
}
