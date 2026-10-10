package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.RegisterContestRequest;
import com.shawnix.seeql.dto.response.contest.ContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantResponse;
import com.shawnix.seeql.dto.response.contest.ContestSummaryResponse;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contests")
@RequiredArgsConstructor
public class ContestController {

    private final ContestService contestService;

    @GetMapping
    public ApiResponse<PaginationResponse<ContestSummaryResponse>> getContests(
            @RequestParam(required = false) ContestStatus status,
            @RequestParam(required = false) String keyword,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(sort = "startTime", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        Long currentUserId = authenticatedUser != null ? authenticatedUser.id() : null;
        PaginationResponse<ContestSummaryResponse> response = contestService.getPublicContests(status, keyword, currentUserId, pageable);
        return ApiResponse.<PaginationResponse<ContestSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contests fetched successfully")
                .data(response)
                .build();
    }

    @GetMapping("/{slug}")
    public ApiResponse<ContestDetailResponse> getContestBySlug(
            @PathVariable String slug,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        Long currentUserId = authenticatedUser != null ? authenticatedUser.id() : null;
        ContestDetailResponse response = contestService.getContestBySlug(slug, currentUserId);
        return ApiResponse.<ContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest detail fetched successfully")
                .data(response)
                .build();
    }

    @PostMapping("/{id}/register")
    public ApiResponse<Void> registerContest(
            @PathVariable Long id,
            @RequestBody(required = false) RegisterContestRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        contestService.registerContest(id, request, authenticatedUser.id());
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Successfully registered for contest")
                .build();
    }

    @DeleteMapping("/{id}/register")
    public ApiResponse<Void> unregisterContest(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        contestService.unregisterContest(id, authenticatedUser.id());
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Successfully unregistered from contest")
                .build();
    }

    @GetMapping("/{slug}/participants")
    public ApiResponse<PaginationResponse<ContestParticipantResponse>> getContestParticipants(
            @PathVariable String slug,
            @RequestParam(required = false) String keyword,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        PaginationResponse<ContestParticipantResponse> response = contestService.getContestParticipants(slug, keyword, pageable);
        return ApiResponse.<PaginationResponse<ContestParticipantResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participants fetched successfully")
                .data(response)
                .build();
    }
}
