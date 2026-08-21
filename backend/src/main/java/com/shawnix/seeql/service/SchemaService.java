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

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class SchemaService {
    private final SchemaRepository schemaRepository;
    private final ProblemRepository problemRepository;

    @Transactional
    public SchemaResponse addSchema(Long problemId, MultipartFile file) {
        return saveSchema(problemId, readFile(file));
    }

    @Transactional
    public SchemaResponse addSchemaFromText(Long problemId, AddSchemaRequest request) {
        return saveSchema(problemId, request.getContent());
    }

    public SchemaResponse getSchemaByProblemId(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        Schema schema = getProblemSchema(problem);
        return toResponse(schema, problemId);
    }

    @Transactional
    public void deleteSchemaByProblemId(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        Schema schema = getProblemSchema(problem);
        problem.setSchemaId(null);
        problemRepository.save(problem);
        schemaRepository.delete(schema);
    }

    private SchemaResponse saveSchema(Long problemId, String content) {
        Problem problem = getProblemEntity(problemId);
        if (problem.getSchemaId() != null) {
            schemaRepository.deleteById(problem.getSchemaId());
        }

        Schema schema = Schema.builder().schemaContent(content).build();
        schema.setCreatorId(problem.getCreatorId());
        Schema savedSchema = schemaRepository.save(schema);
        problem.setSchemaId(savedSchema.getId());
        problemRepository.save(problem);
        return toResponse(savedSchema, problemId);
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private Schema getProblemSchema(Problem problem) {
        if (problem.getSchemaId() == null) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }
        return schemaRepository.findById(problem.getSchemaId())
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private String readFile(MultipartFile file) {
        try {
            return new String(file.getBytes(), StandardCharsets.UTF_8);
        } catch (IOException exception) {
            throw new IllegalArgumentException("Cannot read schema file", exception);
        }
    }

    private SchemaResponse toResponse(Schema schema, Long problemId) {
        return SchemaResponse.builder()
                .id(schema.getId())
                .schemaContent(schema.getSchemaContent())
                .problemId(problemId)
                .createdAt(schema.getCreatedAt())
                .build();
    }
}
