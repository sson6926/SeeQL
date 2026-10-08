package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ProblemService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import org.springframework.data.domain.Pageable;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;

    public record SolutionRequest(@jakarta.validation.constraints.NotBlank
                                  @jakarta.validation.constraints.Size(max = 65536) String sql) {}

    @PutMapping("/{id}/solution")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<Void> solution(
            @PathVariable("id") Long problemId,
            @Valid @RequestBody SolutionRequest solutionRequest
    ) {
        problemService.updateSolution(problemId, solutionRequest.sql());
        return ApiResponse.<Void>builder().code(200).message("Solution saved").build();
    }

    @GetMapping("/{id}/solution")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<SolutionRequest> getSolution(@PathVariable("id") Long problemId) {
        return ApiResponse.<SolutionRequest>builder()
                .code(HttpStatus.OK.value())
                .message("Solution fetched successfully")
                .data(new SolutionRequest(problemService.getSolution(problemId)))
                .build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProblemResponse> createProblem(
            @Valid @RequestBody CreateProblemRequest createProblemRequest,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Problem created successfully")
                .data(problemService.createProblem(createProblemRequest, authenticatedUser.id()))
                .build();
    }

    @GetMapping
    public ApiResponse<PaginationResponse<ProblemSummaryResponse>> getAllProblems(
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) String keyword,
            Pageable pageable) {
        return ApiResponse.<PaginationResponse<ProblemSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Problems fetched successfully")
                .data(problemService.searchProblems(topicId, difficulty, keyword, pageable))
                .build();
    }

    @GetMapping("/slug/{slug}")
    public ApiResponse<ProblemDetailResponse> getProblemBySlug(@PathVariable String slug) {
        return ApiResponse.<ProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemBySlug(slug))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<ProblemResponse> getProblemById(@PathVariable("id") Long problemId) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemById(problemId))
                .build();
    }

    @PatchMapping("/{id}")
    public ApiResponse<ProblemResponse> updateProblem(
            @PathVariable("id") Long problemId,
            @Valid @RequestBody UpdateProblemRequest updateProblemRequest
    ) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem updated successfully")
                .data(problemService.updateProblem(problemId, updateProblemRequest))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteProblem(@PathVariable("id") Long problemId) {
        problemService.deleteProblem(problemId);
        return ApiResponse.<String>builder()
                .code(HttpStatus.OK.value())
                .message("Problem deleted successfully")
                .data(null)
                .build();
    }
}
