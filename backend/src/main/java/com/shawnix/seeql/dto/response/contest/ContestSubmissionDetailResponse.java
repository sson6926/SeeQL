package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ContestSubmissionDetailResponse {
    private Long id;
    private Long userId;
    private String username;
    private String userAvatarUrl;
    private String label;
    private SqlDialect dialect;
    private SubmissionStatus status;
    private Verdict verdict;
    private Long executionTimeMs;
    private Integer score;
    private Integer passedCount;
    private Integer totalCount;
    private LocalDateTime submittedAt;
    private String sql;
}
