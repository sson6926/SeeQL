package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.enums.ParticipantStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ContestParticipantResponse {
    private Long id;
    private Long userId;
    private String name;
    private String avatarUrl;
    private ParticipantStatus status;
    private LocalDateTime registeredAt;
}

