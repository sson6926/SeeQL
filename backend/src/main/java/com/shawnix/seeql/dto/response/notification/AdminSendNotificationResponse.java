package com.shawnix.seeql.dto.response.notification;

public record AdminSendNotificationResponse(
        int targetedUsers,
        int deliveredCount
) {}
