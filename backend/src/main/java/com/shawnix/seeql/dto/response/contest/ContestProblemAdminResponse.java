package com.shawnix.seeql.dto.response.contest;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ContestProblemAdminResponse {
    private Long id;
    private Long problemId;
    private String label;
    private Integer point;
}

