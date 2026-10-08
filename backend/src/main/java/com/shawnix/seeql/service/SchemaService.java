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
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SchemaService {
    private final SchemaRepository schemaRepository;
    private final ProblemRepository problemRepository;
    private final MinioService minioService;

    @Transactional
    public SchemaResponse addSchema(Long problemId, MultipartFile file) {
        Schema schema = getOrCreateSchemaForUpdate(problemId);
        String key = "problems/" + problemId + "/schema/schema.sql";
        minioService.uploadFile(file, key);
        return saveSchema(schema, "schema.sql", key);
    }

    @Transactional
    public SchemaResponse addSchemaFromText(Long problemId, AddSchemaRequest request) {
        Schema schema = getOrCreateSchemaForUpdate(problemId);
        String name = request.getName() == null ? "schema.sql" : request.getName();
        String key = "problems/" + problemId + "/schema/" + name;
        minioService.saveText(request.getContent(), key);
        return saveSchema(schema, name, key);
    }

    public SchemaResponse getSchemaByProblemId(Long problemId) {
        problemRepository.findByIdAndDeletedAtIsNull(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(getSchema(problemId));
    }

    @Transactional
    public void deleteSchemaByProblemId(Long problemId) {
        lockProblem(problemId);
        Schema schema = getSchema(problemId);
        schemaRepository.delete(schema);
    }

    private Schema getOrCreateSchemaForUpdate(Long problemId) {
        // Lock the parent even when no schema exists, serializing first creation too.
        Problem problem = lockProblem(problemId);
        return schemaRepository.findByProblem_Id(problemId)
                .orElseGet(() -> Schema.builder().problem(problem).build());
    }

    private Problem lockProblem(Long id) {
        return problemRepository.findActiveByIdForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private Schema getSchema(Long problemId) {
        return schemaRepository.findByProblem_Id(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.SCHEMA_NOT_FOUND));
    }

    private SchemaResponse saveSchema(Schema schema, String name, String key) {
        schema.setName(name);
        schema.setSchemaContentKey(key);
        return toResponse(schemaRepository.save(schema));
    }

    private SchemaResponse toResponse(Schema schema) {
        return SchemaResponse.builder()
                .id(schema.getId()).name(schema.getName())
                .content(minioService.readText(schema.getSchemaContentKey()))
                .problemId(schema.getProblem().getId()).createdAt(schema.getCreatedAt())
                .build();
    }
}
