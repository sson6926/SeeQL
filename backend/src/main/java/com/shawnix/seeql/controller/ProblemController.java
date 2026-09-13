package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ProblemService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import org.springframework.data.domain.Pageable;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProblemResponse> createProblem(@Valid @RequestBody CreateProblemRequest request,
                                                       @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Problem created successfully")
                .data(problemService.createProblem(request, principal.id()))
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
    public ApiResponse<ProblemResponse> getProblemBySlug(@PathVariable String slug) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemBySlug(slug))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<ProblemResponse> getProblemById(@PathVariable Long id) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemById(id))
                .build();
    }

    @PatchMapping("/{id}")
    public ApiResponse<ProblemResponse> updateProblem(@PathVariable Long id,
                                                      @Valid @RequestBody UpdateProblemRequest request) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem updated successfully")
                .data(problemService.updateProblem(id, request))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteProblem(@PathVariable Long id) {
        problemService.deleteProblem(id);
        return ApiResponse.<String>builder()
                .code(HttpStatus.OK.value())
                .message("Problem deleted successfully")
                .data(null)
                .build();
    }
}
