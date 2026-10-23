package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.service.ProblemService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({"/api/v1/problems", "/api/problems"})
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;

    @GetMapping
    public ApiResponse<PaginationResponse<ProblemSummaryResponse>> getAllProblems(
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) SqlDialect dialect,
            @RequestParam(required = false) String keyword,
            Pageable pageable
    ) {
        return ApiResponse.<PaginationResponse<ProblemSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Problems fetched successfully")
                .data(problemService.searchProblems(topicId, difficulty, dialect, keyword, pageable))
                .build();
    }

    @GetMapping("/slug/{slug}")
    public ApiResponse<ProblemDetailResponse> getProblemBySlug(
            @PathVariable String slug,
            @RequestParam(required = false) SqlDialect dialect
    ) {
        return ApiResponse.<ProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemBySlug(slug, dialect))
                .build();
    }

    @GetMapping("/{slug}")
    public ApiResponse<ProblemDetailResponse> getProblemBySlugDirect(
            @PathVariable String slug,
            @RequestParam(required = false) SqlDialect dialect
    ) {
        return ApiResponse.<ProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemBySlug(slug, dialect))
                .build();
    }

    @GetMapping("/id/{id}")
    public ApiResponse<ProblemResponse> getProblemById(@PathVariable("id") Long problemId) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(problemService.getProblemById(problemId))
                .build();
    }
}
