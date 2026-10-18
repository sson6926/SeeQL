package com.shawnix.seeql.dto.request.contest;

import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UpdateContestRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;

    @NotBlank(message = "Slug is required")
    @Size(max = 300, message = "Slug must not exceed 300 characters")
    private String slug;

    private String description;

    @NotNull(message = "Mode is required")
    private ContestMode mode;

    @NotNull(message = "Status is required")
    private ContestStatus status;

    @NotNull(message = "Visibility is required")
    private ContestVisibility visibility;

    @Size(max = 255, message = "Password must not exceed 255 characters")
    private String password;

    @NotNull(message = "Start time is required")
    private LocalDateTime startTime;

    @NotNull(message = "End time is required")
    private LocalDateTime endTime;

    private LocalDateTime freezeTime;
}

