package com.shawnix.seeql.dto.response.problem;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProblemSampleCase {
    private Long id;
    private String seed;
}
