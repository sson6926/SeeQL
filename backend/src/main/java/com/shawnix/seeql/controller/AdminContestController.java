package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.AddContestProblemRequest;
import com.shawnix.seeql.dto.request.contest.ContestParticipantIdsRequest;
import com.shawnix.seeql.dto.request.contest.CreateContestRequest;
import com.shawnix.seeql.dto.request.contest.UpdateContestProblemRequest;
import com.shawnix.seeql.dto.request.contest.UpdateContestRequest;
import com.shawnix.seeql.dto.response.contest.AdminContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.AdminContestSummaryResponse;
import com.shawnix.seeql.dto.response.contest.ContestProblemAdminResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantAdminResponse;
import com.shawnix.seeql.enums.ContestStatus;

import java.util.List;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.AdminContestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/contests")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
public class AdminContestController {

    private final AdminContestService adminContestService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<AdminContestDetailResponse> createContest(
            @Valid @RequestBody CreateContestRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminContestDetailResponse response = adminContestService.createContest(request, authenticatedUser.id());
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Contest created successfully")
                .data(response)
                .build();
    }

    @GetMapping
    public ApiResponse<PaginationResponse<AdminContestSummaryResponse>> getContests(
            @RequestParam(required = false) ContestStatus status,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false, defaultValue = "false") boolean mine,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        PaginationResponse<AdminContestSummaryResponse> response =
                adminContestService.getContests(status, keyword, mine, authenticatedUser, pageable);
        return ApiResponse.<PaginationResponse<AdminContestSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contests fetched successfully")
                .data(response)
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminContestDetailResponse> getContestById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminContestDetailResponse response = adminContestService.getContestById(id, authenticatedUser);
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest fetched successfully")
                .data(response)
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<AdminContestDetailResponse> updateContest(
            @PathVariable Long id,
            @Valid @RequestBody UpdateContestRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminContestDetailResponse response = adminContestService.updateContest(id, request, authenticatedUser);
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest updated successfully")
                .data(response)
                .build();
    }

    @PatchMapping("/{id}/freeze")
    public ApiResponse<AdminContestDetailResponse> updateContestFreeze(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean frozen,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminContestDetailResponse response = adminContestService.updateContestFreeze(id, frozen, authenticatedUser);
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message(frozen ? "Contest leaderboard frozen" : "Contest leaderboard unfrozen")
                .data(response)
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteContest(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminContestService.deleteContest(id, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Contest deleted successfully")
                .build();
    }

    @GetMapping("/{contestId}/problems")
    public ApiResponse<List<ContestProblemAdminResponse>> getContestProblems(@PathVariable Long contestId) {
        List<ContestProblemAdminResponse> response = adminContestService.getContestProblems(contestId);
        return ApiResponse.<List<ContestProblemAdminResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contest problems fetched successfully")
                .data(response)
                .build();
    }

    @PostMapping("/{contestId}/problems")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ContestProblemAdminResponse> addContestProblem(
            @PathVariable Long contestId,
            @Valid @RequestBody AddContestProblemRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ContestProblemAdminResponse response = adminContestService.addContestProblem(contestId, request, authenticatedUser);
        return ApiResponse.<ContestProblemAdminResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Problem added to contest successfully")
                .data(response)
                .build();
    }

    @PutMapping("/{contestId}/problems/{contestProblemId}")
    public ApiResponse<ContestProblemAdminResponse> updateContestProblem(
            @PathVariable Long contestId,
            @PathVariable Long contestProblemId,
            @Valid @RequestBody UpdateContestProblemRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ContestProblemAdminResponse response = adminContestService.updateContestProblem(contestId, contestProblemId, request, authenticatedUser);
        return ApiResponse.<ContestProblemAdminResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest problem updated successfully")
                .data(response)
                .build();
    }

    @DeleteMapping("/{contestId}/problems/{contestProblemId}")
    public ApiResponse<Void> deleteContestProblem(
            @PathVariable Long contestId,
            @PathVariable Long contestProblemId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminContestService.deleteContestProblem(contestId, contestProblemId, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Problem removed from contest successfully")
                .build();
    }

    @GetMapping("/{contestId}/participants")
    public ApiResponse<List<ContestParticipantAdminResponse>> getContestParticipants(@PathVariable Long contestId) {
        List<ContestParticipantAdminResponse> response = adminContestService.getContestParticipants(contestId);
        return ApiResponse.<List<ContestParticipantAdminResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participants fetched successfully")
                .data(response)
                .build();
    }

    @GetMapping("/{contestId}/participants/{participantId}")
    public ApiResponse<ContestParticipantAdminResponse> getContestParticipant(
            @PathVariable Long contestId,
            @PathVariable Long participantId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ContestParticipantAdminResponse response = adminContestService.getContestParticipant(contestId, participantId, authenticatedUser);
        return ApiResponse.<ContestParticipantAdminResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participant fetched successfully")
                .data(response)
                .build();
    }

    @GetMapping("/{contestId}/candidates")
    public ApiResponse<PaginationResponse<ContestParticipantAdminResponse>> getContestCandidates(
            @PathVariable Long contestId,
            @RequestParam(required = false) String name,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(sort = "name", direction = Sort.Direction.ASC) Pageable pageable
    ) {
        return ApiResponse.<PaginationResponse<ContestParticipantAdminResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contest candidates fetched successfully")
                .data(adminContestService.getContestCandidates(contestId, name, authenticatedUser, pageable))
                .build();
    }

    @PostMapping("/{contestId}/participants")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<List<ContestParticipantAdminResponse>> addContestParticipants(
            @PathVariable Long contestId,
            @Valid @RequestBody ContestParticipantIdsRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        List<ContestParticipantAdminResponse> response = adminContestService.addContestParticipants(contestId, request.getUserIds(), authenticatedUser);
        return ApiResponse.<List<ContestParticipantAdminResponse>>builder()
                .code(HttpStatus.CREATED.value())
                .message("Contest participants added successfully")
                .data(response)
                .build();
    }

    @DeleteMapping("/{contestId}/participants")
    public ApiResponse<Void> removeContestParticipants(
            @PathVariable Long contestId,
            @Valid @RequestBody ContestParticipantIdsRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminContestService.removeContestParticipants(contestId, request.getUserIds(), authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participants removed successfully")
                .build();
    }

    @PostMapping("/{contestId}/participants/{participantId}/disqualify")
    public ApiResponse<ContestParticipantAdminResponse> disqualifyContestParticipant(
            @PathVariable Long contestId,
            @PathVariable Long participantId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ContestParticipantAdminResponse response = adminContestService.disqualifyContestParticipant(contestId, participantId, authenticatedUser);
        return ApiResponse.<ContestParticipantAdminResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participant disqualified successfully")
                .data(response)
                .build();
    }

    @PostMapping("/{contestId}/participants/{participantId}/restore")
    public ApiResponse<ContestParticipantAdminResponse> restoreContestParticipant(
            @PathVariable Long contestId,
            @PathVariable Long participantId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ContestParticipantAdminResponse response = adminContestService.restoreContestParticipant(contestId, participantId, authenticatedUser);
        return ApiResponse.<ContestParticipantAdminResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest participant restored successfully")
                .data(response)
                .build();
    }
}

