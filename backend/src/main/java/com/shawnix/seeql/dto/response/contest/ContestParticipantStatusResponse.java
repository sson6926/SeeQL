package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ParticipantStatus;

public record ContestParticipantStatusResponse(ParticipantStatus status, ContestStatus contestStatus) {}