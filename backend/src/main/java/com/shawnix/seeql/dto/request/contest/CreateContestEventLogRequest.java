package com.shawnix.seeql.dto.request.contest;

import jakarta.validation.constraints.*;

public record CreateContestEventLogRequest(
        @NotNull @Positive Long userId,
        @NotBlank @Size(max = 100) String type,
        @NotBlank @Size(max = 2000) String message
) {}
