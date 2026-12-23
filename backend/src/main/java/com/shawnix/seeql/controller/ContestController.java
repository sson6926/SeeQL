package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.RegisterContestRequest;
import com.shawnix.seeql.dto.response.contest.ContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantStatusResponse;
import com.shawnix.seeql.dto.response.contest.ContestSummaryResponse;
import com.shawnix.seeql.dto.response.contest.ContestProblemResponse;
import com.shawnix.seeql.dto.response.contest.ContestLeaderboardEntryResponse;
import com.shawnix.seeql.dto.response.contest.ContestSubmissionResponse;
import com.shawnix.seeql.dto.response.contest.ContestSubmissionDetailResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.request.submission.SubmissionRequest;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.service.SubmissionService;
import jakarta.servlet.http.HttpServletRequest;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestParticipantStatusService;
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
    private final SubmissionService submissionService;
    private final ContestParticipantStatusService contestParticipantStatusService;

    @GetMapping("/{slug}/participant-status/me")
    public ApiResponse<ContestParticipantStatusResponse> getMyParticipantStatus(
            @PathVariable String slug,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        return ApiResponse.<ContestParticipantStatusResponse>builder()
                .code(HttpStatus.OK.value()).message("Contest participant status fetched successfully")
                .data(contestParticipantStatusService.getMyStatus(slug, authenticatedUser)).build();
    }

    @GetMapping("/{slug}/leaderboard")
    public ApiResponse<java.util.List<ContestLeaderboardEntryResponse>> getLeaderboard(
            @PathVariable String slug,
            @RequestParam(defaultValue = "false") boolean includeUnfrozen,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        return ApiResponse.<java.util.List<ContestLeaderboardEntryResponse>>builder()
                .code(HttpStatus.OK.value()).message("Contest leaderboard fetched successfully")
                .data(contestService.getContestLeaderboard(slug, includeUnfrozen, authenticatedUser)).build();
    }

    @GetMapping("/{slug}/submissions")
    public ApiResponse<PaginationResponse<ContestSubmissionResponse>> getContestSubmissions(
            @PathVariable String slug,
            @RequestParam(defaultValue = "false") boolean me,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(size = 20, sort = "submittedAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ApiResponse.<PaginationResponse<ContestSubmissionResponse>>builder()
                .code(HttpStatus.OK.value()).message("Contest submissions fetched successfully")
                .data(contestService.getContestSubmissionsForUser(slug, me, authenticatedUser, pageable)).build();
    }

    @GetMapping("/{slug}/submissions/{id}")
    public ApiResponse<ContestSubmissionDetailResponse> getContestSubmission(
            @PathVariable String slug,
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        return ApiResponse.<ContestSubmissionDetailResponse>builder()
                .code(HttpStatus.OK.value()).message("Contest submission fetched successfully")
                .data(contestService.getContestSubmission(slug, id, authenticatedUser)).build();
    }

    @GetMapping("/{slug}/problems")
    public ApiResponse<java.util.List<ContestProblemResponse>> getContestProblems(
            @PathVariable String slug,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        return ApiResponse.<java.util.List<ContestProblemResponse>>builder()
                .code(HttpStatus.OK.value()).message("Contest problems fetched successfully")
                .data(contestService.getContestProblems(slug, authenticatedUser)).build();
    }

    @GetMapping("/{slug}/problems/{label}")
    public ApiResponse<ProblemDetailResponse> getContestProblem(
            @PathVariable String slug,
            @PathVariable String label,
            @RequestParam(required = false) SqlDialect dialect,
            @AuthenticationPrincipal UserPrincipal authenticatedUser) {
        return ApiResponse.<ProblemDetailResponse>builder()
                .code(HttpStatus.OK.value()).message("Contest problem fetched successfully")
                .data(contestService.getContestProblem(slug, label, dialect, authenticatedUser)).build();
    }

    @PostMapping("/{slug}/problems/{label}/submit")
    public ApiResponse<SubmissionResponse> submitContestProblem(
            @PathVariable String slug,
            @PathVariable String label,
            @Valid @RequestBody SubmissionRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            HttpServletRequest httpRequest) {
        SubmissionResponse response = submissionService.createContestSubmission(
                slug, label, SubmissionKind.SUBMIT, request, authenticatedUser, httpRequest.getRemoteAddr());
        return ApiResponse.<SubmissionResponse>builder().code(HttpStatus.ACCEPTED.value())
                .message("Queued").data(response).build();
    }

    @PostMapping("/{slug}/problems/{label}/run")
    public ApiResponse<SubmissionResponse> runContestProblem(
            @PathVariable String slug,
            @PathVariable String label,
            @Valid @RequestBody SubmissionRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            HttpServletRequest httpRequest) {
        SubmissionResponse response = submissionService.createContestSubmission(
                slug, label, SubmissionKind.RUN, request, authenticatedUser, httpRequest.getRemoteAddr());
        return ApiResponse.<SubmissionResponse>builder().code(HttpStatus.ACCEPTED.value())
                .message("Sample run queued").data(response).build();
    }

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
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        PaginationResponse<ContestParticipantResponse> response =
                contestService.getContestParticipants(slug, keyword, pageable, authenticatedUser);
        return ApiResponse.<PaginationResponse<ContestParticipantResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participants fetched successfully")
                .data(response)
                .build();
    }
}
