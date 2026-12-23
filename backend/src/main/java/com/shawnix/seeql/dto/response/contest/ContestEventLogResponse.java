package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.entity.ContestEventLog;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import java.time.LocalDateTime;

public record ContestEventLogResponse(
        Long id, UserRefResponse user, Long contestId, String type, String message, LocalDateTime createdAt
) {
    public static ContestEventLogResponse from(ContestEventLog log) {
        return new ContestEventLogResponse(log.getId(), UserRefResponse.from(log.getUser()), log.getContest().getId(),
                log.getType(), log.getMessage(), log.getCreatedAt());
    }
}
