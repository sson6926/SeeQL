package com.shawnix.seeql.dto.response.notification;

import com.shawnix.seeql.entity.Notification;
import com.shawnix.seeql.enums.NotificationCategory;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import lombok.Builder;

import java.time.LocalDateTime;

@Builder
public record NotificationResponse(
        Long id,
        NotificationType type,
        NotificationCategory category,
        String title,
        String message,
        NotificationTargetType targetType,
        Long targetId,
        String targetRef,
        boolean read,
        LocalDateTime readAt,
        LocalDateTime createdAt
) {
    public static NotificationResponse from(Notification notification) {
        NotificationType type = notification.getType();
        return new NotificationResponse(
                notification.getId(),
                type,
                type != null ? type.getCategory() : NotificationCategory.SYSTEM,
                notification.getTitle(),
                notification.getMessage(),
                notification.getTargetType(),
                notification.getTargetId(),
                notification.getTargetRef(),
                notification.isRead(),
                notification.getReadAt(),
                notification.getCreatedAt()
        );
    }
}
