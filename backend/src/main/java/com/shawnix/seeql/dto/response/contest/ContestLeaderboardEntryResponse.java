package com.shawnix.seeql.dto.response.contest;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ContestLeaderboardEntryResponse {
    private Integer rank;
    private Long userId;
    private String name;
    private String avatarUrl;
    private Integer score;
    private Integer solvedCount;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Long penaltyMinutes;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private java.util.List<ProblemCell> problems;

    public record ProblemCell(String label, boolean accepted, int wrongAttempts, Long acceptedMinute, boolean firstSolve) {}

    public record Entry(Long userId, String name, String avatarUrl, Integer score, Integer solvedCount,
                        java.time.LocalDateTime lastSubmitAt) {}
}
