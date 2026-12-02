package com.shawnix.seeql.dto.response.notification;

import com.shawnix.seeql.entity.Notification;
import lombok.Builder;

import java.time.LocalDateTime;

@Builder
public record NotificationResponse(Long id, String type, String message, boolean read,
                                   Long contestId, String contestSlug, LocalDateTime createdAt) {
    public static NotificationResponse from(Notification notification) {
        return new NotificationResponse(notification.getId(), notification.getType(), notification.getMessage(),
                notification.isRead(), notification.getContest().getId(), notification.getContest().getSlug(),
                notification.getCreatedAt());
    }
}
