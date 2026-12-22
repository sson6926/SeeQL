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
    private Integer score;
    private Integer solvedCount;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Long penaltyMinutes;

    public record Entry(Long userId, String name, Integer score, Integer solvedCount,
                        java.time.LocalDateTime lastSubmitAt) {}
}
