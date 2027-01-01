package com.shawnix.seeql.dto.request.notification;

import com.shawnix.seeql.enums.NotificationType;

public record NotificationCommand(
        NotificationType type,
        String title,
        String message,
        NotificationTarget target,
        String dedupKey
) {
    public NotificationCommand(NotificationType type, String message, NotificationTarget target, String dedupKey) {
        this(type, type != null ? type.getDefaultTitle() : null, message, target, dedupKey);
    }
}
