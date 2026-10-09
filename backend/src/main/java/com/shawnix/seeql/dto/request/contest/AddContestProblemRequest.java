package com.shawnix.seeql.dto.request.contest;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AddContestProblemRequest {

    @NotNull(message = "Problem ID is required")
    @Positive(message = "Problem ID must be positive")
    private Long problemId;

    @NotBlank(message = "Label is required")
    @Size(max = 10, message = "Label must not exceed 10 characters")
    private String label;

    @NotNull(message = "Point is required")
    @Min(value = 0, message = "Point must be greater than or equal to 0")
    private Integer point;
}

