package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.AddSchemaRequest;
import com.shawnix.seeql.dto.response.problem.SchemaResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Schema;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.SchemaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class SchemaService {

    private final SchemaRepository schemaRepository;
    private final ProblemRepository problemRepository;
    private final MinioService minioService;

    public SchemaResponse addSchema(Long problemId, MultipartFile file) {
        Problem problem = getProblemEntity(problemId);

        // Delete existing schema if it exists
        Schema existingSchema = schemaRepository.findByProblemId(problem.getId()).stream().findFirst().orElse(null);
        if (existingSchema != null) {
            schemaRepository.delete(existingSchema);
        }

        String filename = "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;
        minioService.uploadFile(file, objectKey);

        Schema schema = Schema.builder()
                .problemId(problem.getId())
                .name(filename)
                .schemaContentKey(objectKey)
                .build();

        Schema savedSchema = schemaRepository.save(schema);
        return toResponse(savedSchema);
    }

    public SchemaResponse addSchemaFromText(Long problemId, AddSchemaRequest request) {
        Problem problem = getProblemEntity(problemId);

        // Delete existing schema if it exists
        Schema existingSchema = schemaRepository.findByProblemId(problem.getId()).stream().findFirst().orElse(null);
        if (existingSchema != null) {
            schemaRepository.delete(existingSchema);
        }

        String filename = request.getName() != null ? request.getName() : "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;

        minioService.saveText(request.getContent(), objectKey);

        Schema schema = Schema.builder()
                .problemId(problem.getId())
                .name(filename)
                .schemaContentKey(objectKey)
                .build();

        Schema savedSchema = schemaRepository.save(schema);
        return toResponse(savedSchema);
    }

    public SchemaResponse getSchemaByProblemId(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        Schema schema = schemaRepository.findByProblemId(problem.getId()).stream()
                .findFirst()
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(schema);
    }

    public void deleteSchemaByProblemId(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        Schema schema = schemaRepository.findByProblemId(problem.getId()).stream()
                .findFirst()
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        schemaRepository.delete(schema);
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private SchemaResponse toResponse(Schema schema) {
        return SchemaResponse.builder()
                .id(schema.getId())
                .name(schema.getName())
                .schemaContentKey(schema.getSchemaContentKey())
                .problemId(schema.getProblemId())
                .createdAt(schema.getCreatedAt())
                .build();
    }
}
