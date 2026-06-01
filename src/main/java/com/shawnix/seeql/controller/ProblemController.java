package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.service.ProblemService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ProblemResponse> createProblem(@Valid @RequestBody CreateProblemRequest request) {
        return ApiResponse.<ProblemResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Problem created successfully")
                .data(problemService.createProblem(request))
                .build();
    }

    @GetMapping
    public ApiResponse<List<ProblemSummaryResponse>> getAllProblems() {
        return ApiResponse.<List<ProblemSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Problems fetched successfully")
                .data(problemService.getAllProblems())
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
                                                      @RequestBody UpdateProblemRequest request) {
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
                .data("deleted")
                .build();
    }

    @PostMapping("/{id}/schema")
    public ApiResponse<String> addSchema(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        String key = problemService.addSchema(id, file);
        return ApiResponse.<String>builder()
                .code(HttpStatus.CREATED.value())
                .message("Schema uploaded")
                .data(key)
                .build();
    }

    @PostMapping("/{id}/schema/text")
    public ApiResponse<String> addSchemaFromText(@PathVariable Long id,
                                                 @Valid @RequestBody com.shawnix.seeql.dto.request.problem.AddSchemaRequest request) {
        String key = problemService.addSchemaFromText(id, request.getName(), request.getContent());
        return ApiResponse.<String>builder()
                .code(HttpStatus.CREATED.value())
                .message("Schema uploaded from text")
                .data(key)
                .build();
    }
}
