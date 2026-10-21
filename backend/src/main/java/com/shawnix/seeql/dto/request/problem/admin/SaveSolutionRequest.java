package com.shawnix.seeql.dto.request.problem.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record SaveSolutionRequest(
        @NotBlank(message = "SQL solution cannot be blank")
        @Size(max = 65536, message = "SQL solution must not exceed 65536 characters")
        String sql
) {}
