package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveJudgingConfigurationRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveSchemaRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveSolutionRequest;
import com.shawnix.seeql.dto.request.problem.admin.UpdateDialectStatusRequest;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.dto.response.problem.admin.AdminProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.admin.AdminProblemSummaryResponse;
import com.shawnix.seeql.dto.response.problem.admin.DialectInfoResponse;
import com.shawnix.seeql.dto.response.problem.admin.ProblemPublishQueuedResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.AdminProblemService;
import com.shawnix.seeql.service.ProblemPublishAsyncService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/problems")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
public class AdminProblemController {

    private final AdminProblemService adminProblemService;
    private final ProblemPublishAsyncService problemPublishAsyncService;

    // --- Problem CRUD ---

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<AdminProblemDetailResponse> createProblem(
            @Valid @RequestBody CreateProblemRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminProblemDetailResponse result = adminProblemService.createProblem(request, authenticatedUser.id());
        return ApiResponse.<AdminProblemDetailResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Problem created successfully")
                .data(result)
                .build();
    }

    @GetMapping
    public ApiResponse<PaginationResponse<AdminProblemSummaryResponse>> getProblems(
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) QuestionStatus status,
            @RequestParam(required = false) ProblemVisibility visibility,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false, defaultValue = "false") boolean mine,
            @AuthenticationPrincipal UserPrincipal authenticatedUser,
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        return ApiResponse.<PaginationResponse<AdminProblemSummaryResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Problems fetched successfully")
                .data(adminProblemService.getProblems(topicId, difficulty, status, visibility, keyword, mine, authenticatedUser, pageable))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminProblemDetailResponse> getProblemById(@PathVariable Long id) {
        return ApiResponse.<AdminProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(adminProblemService.getProblemById(id))
                .build();
    }

    @GetMapping("/slug/{slug}")
    public ApiResponse<AdminProblemDetailResponse> getProblemBySlug(@PathVariable String slug) {
        return ApiResponse.<AdminProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem fetched successfully")
                .data(adminProblemService.getProblemBySlug(slug))
                .build();
    }

    @PatchMapping("/{id}")
    public ApiResponse<AdminProblemDetailResponse> updateProblem(
            @PathVariable Long id,
            @Valid @RequestBody UpdateProblemRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        AdminProblemDetailResponse result = adminProblemService.updateProblem(id, request, authenticatedUser);
        return ApiResponse.<AdminProblemDetailResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Problem updated successfully")
                .data(result)
                .build();
    }

    @PostMapping("/{id}/publish")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public ApiResponse<ProblemPublishQueuedResponse> publishProblem(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        ProblemPublishQueuedResponse result = problemPublishAsyncService.requestPublish(id, authenticatedUser);
        return ApiResponse.<ProblemPublishQueuedResponse>builder()
                .code(HttpStatus.ACCEPTED.value())
                .message(result.alreadyInProgress()
                        ? "Problem publish is already in progress"
                        : "Problem publish queued; you will receive a notification once verification completes")
                .data(result)
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteProblem(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminProblemService.deleteProblem(id, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Problem deleted successfully")
                .build();
    }

    // --- Dialect Management ---

    @GetMapping("/{id}/dialects")
    public ApiResponse<List<DialectInfoResponse>> getDialects(@PathVariable Long id) {
        return ApiResponse.<List<DialectInfoResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Dialects fetched successfully")
                .data(adminProblemService.getDialects(id))
                .build();
    }

    @PatchMapping("/{id}/dialects")
    public ApiResponse<DialectInfoResponse> updateDialectStatus(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @Valid @RequestBody UpdateDialectStatusRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return ApiResponse.<DialectInfoResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Dialect status updated successfully")
                .data(adminProblemService.updateDialectStatus(id, dialect, request, authenticatedUser))
                .build();
    }

    @DeleteMapping("/{id}/dialects")
    public ApiResponse<Void> deleteDialect(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminProblemService.deleteDialect(id, dialect, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Dialect deleted successfully")
                .build();
    }

    @PutMapping("/{id}/judging-configuration")
    public ApiResponse<Void> saveJudgingConfiguration(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @Valid @RequestBody SaveJudgingConfigurationRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminProblemService.saveJudgingConfiguration(id, dialect, request, authenticatedUser);
        return ApiResponse.<Void>builder().code(HttpStatus.OK.value()).build();
    }

    @PostMapping("/{id}/expected-outputs/rebuild")
    public ApiResponse<Integer> rebuildExpectedOutputs(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @RequestParam(defaultValue = "false") boolean missingOnly,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        int prepared = adminProblemService.rebuildExpectedOutputs(id, dialect, missingOnly, authenticatedUser);
        return ApiResponse.<Integer>builder().code(HttpStatus.OK.value()).data(prepared).build();
    }

    // --- Schema Management (?dialect=) ---

    @GetMapping("/{id}/schema")
    public ApiResponse<Map<String, String>> getSchema(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect
    ) {
        return ApiResponse.<Map<String, String>>builder()
                .code(HttpStatus.OK.value())
                .message("Schema fetched successfully")
                .data(Map.of(
                        "dialect", dialect.name(),
                        "schemaContent", adminProblemService.getSchema(id, dialect)
                ))
                .build();
    }

    @PutMapping("/{id}/schema")
    public ApiResponse<Map<String, String>> saveSchema(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @Valid @RequestBody SaveSchemaRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        String saved = adminProblemService.saveSchema(id, dialect, request.getContent(), authenticatedUser);
        return ApiResponse.<Map<String, String>>builder()
                .code(HttpStatus.OK.value())
                .message("Schema saved successfully")
                .data(Map.of("dialect", dialect.name(), "schemaContent", saved))
                .build();
    }

    @PutMapping(value = "/{id}/schema/upload", consumes = "multipart/form-data")
    public ApiResponse<Map<String, String>> uploadSchemaFile(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        String saved = adminProblemService.saveSchemaFile(id, dialect, file, authenticatedUser);
        return ApiResponse.<Map<String, String>>builder()
                .code(HttpStatus.OK.value())
                .message("Schema uploaded successfully")
                .data(Map.of("dialect", dialect.name(), "schemaContent", saved))
                .build();
    }

    // --- Solution Management (?dialect=) ---

    @GetMapping("/{id}/solution")
    public ApiResponse<Map<String, String>> getSolution(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect
    ) {
        return ApiResponse.<Map<String, String>>builder()
                .code(HttpStatus.OK.value())
                .message("Solution fetched successfully")
                .data(Map.of(
                        "dialect", dialect.name(),
                        "sql", adminProblemService.getSolution(id, dialect)
                ))
                .build();
    }

    @PutMapping("/{id}/solution")
    public ApiResponse<Void> saveSolution(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @Valid @RequestBody SaveSolutionRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminProblemService.saveSolution(id, dialect, request.sql(), authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Solution saved successfully")
                .build();
    }

    // --- Test Cases Management (?dialect=) ---

    @GetMapping("/{id}/testcases")
    public ApiResponse<List<TestCaseResponse>> getTestCases(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect
    ) {
        return ApiResponse.<List<TestCaseResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Test cases fetched successfully")
                .data(adminProblemService.getTestCases(id, dialect))
                .build();
    }

    @PostMapping("/{id}/testcases")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TestCaseResponse> addTestCase(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @Valid @RequestBody AddTestCaseRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return ApiResponse.<TestCaseResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Test case created successfully")
                .data(adminProblemService.addTestCase(id, dialect, request, authenticatedUser))
                .build();
    }

    @PostMapping(value = "/{id}/testcases/upload", consumes = "multipart/form-data")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TestCaseResponse> uploadTestCase(
            @PathVariable Long id,
            @RequestParam SqlDialect dialect,
            @RequestParam(value = "seed", required = false) MultipartFile seed,
            @RequestParam(value = "isSample", required = false) Boolean isSample,
            @RequestParam(value = "orderIndex", required = false) Integer orderIndex,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return ApiResponse.<TestCaseResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Test case uploaded successfully")
                .data(adminProblemService.addTestCaseFile(id, dialect, seed, isSample, orderIndex, authenticatedUser))
                .build();
    }

    @PatchMapping("/{id}/testcases/{testCaseId}")
    public ApiResponse<TestCaseResponse> updateTestCase(
            @PathVariable Long id,
            @PathVariable Long testCaseId,
            @Valid @RequestBody UpdateTestCaseRequest request,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        return ApiResponse.<TestCaseResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Test case updated successfully")
                .data(adminProblemService.updateTestCase(id, testCaseId, request, authenticatedUser))
                .build();
    }

    @DeleteMapping("/{id}/testcases/{testCaseId}")
    public ApiResponse<Void> deleteTestCase(
            @PathVariable Long id,
            @PathVariable Long testCaseId,
            @AuthenticationPrincipal UserPrincipal authenticatedUser
    ) {
        adminProblemService.deleteTestCase(id, testCaseId, authenticatedUser);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Test case deleted successfully")
                .build();
    }
}
