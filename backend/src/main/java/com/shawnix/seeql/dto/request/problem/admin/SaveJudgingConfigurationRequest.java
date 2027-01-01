package com.shawnix.seeql.dto.request.problem.admin;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record SaveJudgingConfigurationRequest(
        @Size(max = 65536) String schema,
        @Size(max = 65536) String solution,
        @Size(max = 100) List<@NotNull @Valid Case> testCases
) {
    public record Case(
            Long id,
            @Size(max = 65536) String seed,
            @NotNull Boolean isSample,
            @NotNull Integer orderIndex
    ) {}
}
