package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.service.TestCaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/problems/{problemId}/testcases")
@RequiredArgsConstructor
public class TestCaseController {

    private final TestCaseService testCaseService;

    @PostMapping("/upload")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TestCaseResponse> uploadTestCase(@PathVariable Long problemId,
							@RequestParam(value = "seed", required = false) MultipartFile seed,
							@RequestParam(value = "expectedOutput", required = false) MultipartFile expectedOutput,
							@RequestParam(value = "isSample", required = false) Boolean isSample) {
	return ApiResponse.<TestCaseResponse>builder()
		.code(HttpStatus.CREATED.value())
		.message("Test case uploaded successfully")
		.data(testCaseService.addTestCase(problemId, seed, expectedOutput, isSample))
		.build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TestCaseResponse> addTestCaseFromText(@PathVariable Long problemId,
							     @Valid @RequestBody AddTestCaseRequest request) {
	return ApiResponse.<TestCaseResponse>builder()
		.code(HttpStatus.CREATED.value())
		.message("Test case created successfully")
		.data(testCaseService.addTestCaseFromText(problemId, request))
		.build();
    }

    @GetMapping
    public ApiResponse<List<TestCaseResponse>> getTestCasesByProblemId(@PathVariable Long problemId) {
	return ApiResponse.<List<TestCaseResponse>>builder()
		.code(HttpStatus.OK.value())
		.message("Test cases fetched successfully")
		.data(testCaseService.getTestCasesByProblemId(problemId))
		.build();
    }

    @GetMapping("/{id}")
    public ApiResponse<TestCaseResponse> getTestCaseById(@PathVariable Long problemId, @PathVariable Long id) {
	return ApiResponse.<TestCaseResponse>builder()
		.code(HttpStatus.OK.value())
		.message("Test case fetched successfully")
		.data(testCaseService.getTestCaseById(id))
		.build();
    }

    @PatchMapping("/{id}")
    public ApiResponse<TestCaseResponse> updateTestCase(@PathVariable Long problemId, @PathVariable Long id,
							@RequestBody UpdateTestCaseRequest request) {
	return ApiResponse.<TestCaseResponse>builder()
		.code(HttpStatus.OK.value())
		.message("Test case updated successfully")
		.data(testCaseService.updateTestCase(problemId, id, request))
		.build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteTestCase(@PathVariable Long problemId, @PathVariable Long id) {
	testCaseService.deleteTestCase(problemId, id);
	return ApiResponse.<String>builder()
		.code(HttpStatus.OK.value())
		.message("Test case deleted successfully")
		.data(null)
		.build();
    }
}
