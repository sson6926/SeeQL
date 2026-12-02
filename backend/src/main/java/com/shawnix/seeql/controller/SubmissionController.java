package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.submission.SubmissionRequest;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.SubmissionService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import java.net.URI;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/submissions")
@RequiredArgsConstructor
public class SubmissionController {
    private final SubmissionService submissionService;

    @PostMapping("/problems/{problemId}")
    public ResponseEntity<ApiResponse<SubmissionResponse>> submit(
            @PathVariable Long problemId,
            @Valid @RequestBody SubmissionRequest submissionRequest,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            HttpServletRequest httpServletRequest
    ) {
        return createSubmission(
                problemId,
                SubmissionKind.SUBMIT,
                submissionRequest,
                authenticatedUser,
                httpServletRequest
        );
    }

    @PostMapping("/problems/{problemId}/runs")
    public ResponseEntity<ApiResponse<SubmissionResponse>> run(
            @PathVariable Long problemId,
            @Valid @RequestBody SubmissionRequest submissionRequest,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            HttpServletRequest httpServletRequest
    ) {
        return createSubmission(
                problemId,
                SubmissionKind.RUN,
                submissionRequest,
                authenticatedUser,
                httpServletRequest
        );
    }

    private ResponseEntity<ApiResponse<SubmissionResponse>> createSubmission(
            Long problemId,
            SubmissionKind submissionKind,
            SubmissionRequest submissionRequest,
            UserPrincipal authenticatedUser,
            HttpServletRequest httpServletRequest
    ) {
        SubmissionResponse submissionResponse = submissionService.create(
                problemId,
                submissionKind,
                submissionRequest,
                authenticatedUser,
                httpServletRequest.getRemoteAddr()
        );
        String submissionLocation = submissionKind == SubmissionKind.RUN
                ? "/api/v1/submissions/runs/"
                : "/api/v1/submissions/";

        return ResponseEntity.accepted()
                .location(URI.create(submissionLocation + submissionResponse.id()))
                .body(ApiResponse.<SubmissionResponse>builder()
                        .code(202)
                        .message("Queued")
                        .data(submissionResponse)
                        .build());
    }

    @GetMapping("/{id}")
    public ApiResponse<SubmissionResponse> submission(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return success(submissionService.get(id, SubmissionKind.SUBMIT, authenticatedUser));
    }

    @GetMapping("/runs/{id}")
    public ApiResponse<SubmissionResponse> runResult(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return success(submissionService.get(id, SubmissionKind.RUN, authenticatedUser));
    }

    @GetMapping
    public ApiResponse<PaginationResponse<SubmissionResponse>> submissions(
            @RequestParam(required = false) Long problemId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(size = 20, sort = "id", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        return success(submissionService.history(problemId, SubmissionKind.SUBMIT, authenticatedUser, pageable));
    }

    @GetMapping("/runs")
    public ApiResponse<PaginationResponse<SubmissionResponse>> runs(
            @RequestParam(required = false) Long problemId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(size = 20, sort = "id", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        return success(submissionService.history(problemId, SubmissionKind.RUN, authenticatedUser, pageable));
    }

    private <T> ApiResponse<T> success(T responseData) {
        return ApiResponse.<T>builder()
                .code(200)
                .message("Success")
                .data(responseData)
                .build();
    }
}
