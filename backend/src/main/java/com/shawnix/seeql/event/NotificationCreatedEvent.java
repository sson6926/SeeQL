package com.shawnix.seeql.event;

import com.shawnix.seeql.dto.response.notification.NotificationResponse;

public record NotificationCreatedEvent(
        Long userId,
        NotificationResponse payload
) {}
