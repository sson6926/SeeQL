package com.shawnix.seeql.dto.request.notification;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record BulkNotificationIdsRequest(
        @NotEmpty(message = "Notification ids must not be empty")
        @Size(max = 200, message = "At most 200 notification ids are allowed per request")
        List<@NotNull Long> ids
) {}
