package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.CreateContestRequest;
import com.shawnix.seeql.dto.request.contest.UpdateContestRequest;
import com.shawnix.seeql.dto.response.contest.AdminContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.AdminContestSummaryResponse;
import com.shawnix.seeql.enums.ContestStatus;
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
@PreAuthorize("hasRole('ADMIN')")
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
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        PaginationResponse<AdminContestSummaryResponse> response = adminContestService.getContests(status, keyword, pageable);
        return ApiResponse.<PaginationResponse<AdminContestSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Contests fetched successfully")
                .data(response)
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminContestDetailResponse> getContestById(@PathVariable Long id) {
        AdminContestDetailResponse response = adminContestService.getContestById(id);
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest fetched successfully")
                .data(response)
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<AdminContestDetailResponse> updateContest(
            @PathVariable Long id,
            @Valid @RequestBody UpdateContestRequest request
    ) {
        AdminContestDetailResponse response = adminContestService.updateContest(id, request);
        return ApiResponse.<AdminContestDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Contest updated successfully")
                .data(response)
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteContest(@PathVariable Long id) {
        adminContestService.deleteContest(id);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Contest deleted successfully")
                .build();
    }
}

