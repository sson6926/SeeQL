package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.contest.StudentContestEventLogRequest;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestEventLogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contests/{contestId}/event-logs")
@RequiredArgsConstructor
public class ContestEventLogController {
    private final ContestEventLogService service;

    @PostMapping
    public ApiResponse<Void> recordOwnEvent(
            @PathVariable Long contestId,
            @Valid @RequestBody StudentContestEventLogRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        boolean recorded = service.recordOwnEvent(contestId, request, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message(recorded ? "Contest event logged successfully" : "Duplicate contest event ignored")
                .build();
    }
}
