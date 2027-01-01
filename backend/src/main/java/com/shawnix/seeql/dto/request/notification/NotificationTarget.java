package com.shawnix.seeql.dto.request.notification;

import com.shawnix.seeql.enums.NotificationTargetType;

public record NotificationTarget(
        NotificationTargetType type,
        Long id,
        String ref
) {
    public static NotificationTarget contest(Long id, String slug) {
        return new NotificationTarget(NotificationTargetType.CONTEST, id, slug);
    }

    public static NotificationTarget problem(Long id, String slug) {
        return new NotificationTarget(NotificationTargetType.PROBLEM, id, slug);
    }

    public static NotificationTarget submission(Long id) {
        return new NotificationTarget(NotificationTargetType.SUBMISSION, id, id != null ? String.valueOf(id) : null);
    }

    public static NotificationTarget playgroundSession(String sessionUuid) {
        return new NotificationTarget(NotificationTargetType.PLAYGROUND_SESSION, null, sessionUuid);
    }

    public static NotificationTarget playgroundUsage() {
        return new NotificationTarget(NotificationTargetType.PLAYGROUND_USAGE, null, null);
    }

    public static NotificationTarget account(Long userId) {
        return new NotificationTarget(NotificationTargetType.ACCOUNT, userId, null);
    }

    public static NotificationTarget system() {
        return new NotificationTarget(NotificationTargetType.SYSTEM, null, null);
    }
}
