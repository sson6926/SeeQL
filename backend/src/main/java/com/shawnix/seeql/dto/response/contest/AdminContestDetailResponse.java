package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class AdminContestDetailResponse {
    private Long id;
    private String title;
    private String slug;
    private String description;
    private ContestMode mode;
    private ContestStatus status;
    private ContestVisibility visibility;
    private String password;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private LocalDateTime freezeTime;
    private UserRefResponse createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

