package com.shawnix.seeql.dto.request.notification;

import com.shawnix.seeql.enums.NotificationAudienceType;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record AdminSendNotificationRequest(
        @NotNull(message = "Audience type is required")
        NotificationAudienceType audienceType,
        String roleName,
        @Size(max = 500, message = "At most 500 user ids are allowed per request")
        List<Long> userIds,
        Long contestId,
        NotificationType type,
        @NotBlank(message = "Title is required")
        @Size(max = 255, message = "Title must not exceed 255 characters")
        String title,
        @NotBlank(message = "Message is required")
        @Size(max = 4000, message = "Message must not exceed 4000 characters")
        String message,
        NotificationTargetType targetType,
        Long targetId,
        @Size(max = 300, message = "Target ref must not exceed 300 characters")
        String targetRef,
        @Size(max = 160, message = "Dedup key must not exceed 160 characters")
        String dedupKey
) {}
