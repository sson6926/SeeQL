package com.shawnix.seeql.dto.response.problem;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TestCaseResponse {
    private Long id;
    private String seedObjectKey;
    private String expectedOutputObjectKey;
    private Boolean isSample;
    private Long problemId;
    private LocalDateTime createdAt;
}
