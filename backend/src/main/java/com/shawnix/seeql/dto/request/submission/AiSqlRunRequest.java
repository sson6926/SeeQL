package com.shawnix.seeql.dto.request.submission;

import com.shawnix.seeql.enums.SqlDialect;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record AiSqlRunRequest(@NotNull Long problemId, @NotBlank @Size(max = 65536) String sql,
                              @NotNull SqlDialect dialect) {}
