package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.SqlDialect;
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
    private Boolean isSample;
    private String seed;
    private String expectedHash;
    private Long problemId;
    private SqlDialect dialect;
    private Integer orderIndex;
    private LocalDateTime createdAt;
}
