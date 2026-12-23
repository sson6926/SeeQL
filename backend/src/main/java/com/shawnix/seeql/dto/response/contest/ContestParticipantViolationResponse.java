package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.dto.response.user.UserRefResponse;

public record ContestParticipantViolationResponse(UserRefResponse user, Long violationCount) {
    public ContestParticipantViolationResponse(Long userId, String name, Long violationCount) {
        this(UserRefResponse.builder().id(userId).name(name).build(), violationCount);
    }
}
