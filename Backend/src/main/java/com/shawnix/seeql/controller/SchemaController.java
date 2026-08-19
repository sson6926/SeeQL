package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.problem.AddSchemaRequest;
import com.shawnix.seeql.dto.response.problem.SchemaResponse;
import com.shawnix.seeql.service.SchemaService;
import lombok.RequiredArgsConstructor;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/problems/{problemId}/schemas")
@RequiredArgsConstructor
public class SchemaController {

    private final SchemaService schemaService;

    @PostMapping("/upload")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<SchemaResponse> uploadSchema(@PathVariable Long problemId,
                                                    @RequestParam("file") MultipartFile file) {
        return ApiResponse.<SchemaResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Schema uploaded successfully")
                .data(schemaService.addSchema(problemId, file))
                .build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<SchemaResponse> addSchemaFromText(@PathVariable Long problemId,
                                                         @Valid @RequestBody AddSchemaRequest request) {
        return ApiResponse.<SchemaResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Schema created successfully")
                .data(schemaService.addSchemaFromText(problemId, request))
                .build();
    }

    @GetMapping
    public ApiResponse<SchemaResponse> getSchemaByProblemId(@PathVariable Long problemId) {
        return ApiResponse.<SchemaResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Schema fetched successfully")
                .data(schemaService.getSchemaByProblemId(problemId))
                .build();
    }

    @DeleteMapping
    public ApiResponse<String> deleteSchema(@PathVariable Long problemId) {
        schemaService.deleteSchemaByProblemId(problemId);
        return ApiResponse.<String>builder()
                .code(HttpStatus.OK.value())
                .message("Schema deleted successfully")
                .data(null)
                .build();
    }
}
