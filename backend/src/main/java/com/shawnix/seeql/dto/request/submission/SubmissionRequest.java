package com.shawnix.seeql.dto.request.submission;

import com.shawnix.seeql.enums.SqlDialect;
import jakarta.validation.constraints.*;

public record SubmissionRequest(
        @NotBlank @Size(max = 65536) String sql,
        @NotNull SqlDialect dialect) {}

