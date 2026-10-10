package com.shawnix.seeql.dto.request.contest;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class ContestParticipantIdsRequest {

    @NotEmpty(message = "User IDs are required")
    @Size(max = 500, message = "At most 500 user IDs may be processed at once")
    private List<@NotNull(message = "User ID is required") @Positive(message = "User ID must be positive") Long> userIds;
}
