package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.enums.ParticipantStatus;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ContestParticipantAdminResponse {
    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String avatarUrl;
    private ParticipantStatus status;
}
