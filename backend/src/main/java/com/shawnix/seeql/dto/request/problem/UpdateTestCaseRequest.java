package com.shawnix.seeql.dto.request.problem;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateTestCaseRequest {
    private String seedData;
    private Boolean isSample;
}
