package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.contest.CreateContestEventLogRequest;
import com.shawnix.seeql.dto.response.contest.ContestEventLogResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantViolationResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestEventLogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/contests/{contestId}/event-logs")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
public class AdminContestEventLogController {
    private final ContestEventLogService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ContestEventLogResponse> create(
            @PathVariable Long contestId,
            @Valid @RequestBody CreateContestEventLogRequest request,
            @AuthenticationPrincipal UserPrincipal viewer) {
        return ApiResponse.<ContestEventLogResponse>builder()
                .code(201)
                .message("Contest event logged successfully")
                .data(service.create(contestId, request, viewer))
                .build();
    }

    @GetMapping("/participants")
    public ApiResponse<List<ContestParticipantViolationResponse>> getParticipants(
            @PathVariable Long contestId, @RequestParam(required = false) String name,
            @AuthenticationPrincipal UserPrincipal viewer) {
        return ApiResponse.<List<ContestParticipantViolationResponse>>builder().code(200)
                .message("Participant violations fetched successfully")
                .data(service.getParticipants(contestId, name, viewer)).build();
    }

    @GetMapping("/participants/{userId}")
    public ApiResponse<List<ContestEventLogResponse>> getDetails(
            @PathVariable Long contestId, @PathVariable Long userId,
            @AuthenticationPrincipal UserPrincipal viewer) {
        return ApiResponse.<List<ContestEventLogResponse>>builder().code(200)
                .message("Contest event logs fetched successfully")
                .data(service.getDetails(contestId, userId, viewer)).build();
    }
}
