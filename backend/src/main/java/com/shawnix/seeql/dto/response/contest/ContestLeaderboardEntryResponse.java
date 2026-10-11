package com.shawnix.seeql.dto.response.contest;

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

    public record Entry(Long userId, String name, Integer score, Integer solvedCount,
                        java.time.LocalDateTime lastSubmitAt) {}
}
