package com.shawnix.seeql.dto.request.contest;

import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.ContestVisibility;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CreateContestRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;

    @NotBlank(message = "Slug is required")
    @Size(max = 300, message = "Slug must not exceed 300 characters")
    private String slug;

    private String description;

    @NotNull(message = "Mode is required")
    private ContestMode mode;

    @NotNull(message = "Visibility is required")
    private ContestVisibility visibility;

    @Size(max = 255, message = "Password must not exceed 255 characters")
    private String password;

    @NotNull(message = "Start time is required")
    @Future(message = "Start time must be in the future")
    private LocalDateTime startTime;

    @NotNull(message = "End time is required")
    private LocalDateTime endTime;

    private LocalDateTime freezeTime;
}

