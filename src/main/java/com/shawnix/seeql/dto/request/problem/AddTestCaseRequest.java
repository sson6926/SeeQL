package com.shawnix.seeql.dto.request.problem;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddTestCaseRequest {
    private String seed;
    private String expectedOutput;
    @NotNull
    private Boolean isSample;
}
