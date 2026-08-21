package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProblemSummaryResponse {
    private Long id;
    private String title;
    private Difficulty difficulty;
}
