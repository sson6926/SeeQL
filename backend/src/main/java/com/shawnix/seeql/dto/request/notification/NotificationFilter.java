package com.shawnix.seeql.dto.request.notification;

import com.shawnix.seeql.enums.NotificationCategory;

public record NotificationFilter(
        NotificationCategory category,
        Boolean read,
        String keyword
) {
    public static NotificationFilter empty() {
        return new NotificationFilter(null, null, null);
    }
}
