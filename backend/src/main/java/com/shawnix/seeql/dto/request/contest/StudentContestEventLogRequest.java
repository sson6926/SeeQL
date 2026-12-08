package com.shawnix.seeql.dto.request.contest;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record StudentContestEventLogRequest(
        @NotBlank @Size(max = 100) String type,
        @NotBlank @Size(max = 500) String message
) {}
