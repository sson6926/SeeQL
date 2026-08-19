package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Schema;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.SchemaRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProblemService {

    private static final long DEFAULT_USER_ID = 1L;

    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    private final MinioService minioService;
    private final SchemaRepository schemaRepository;

    public ProblemResponse createProblem(CreateProblemRequest request) {
        User createdBy = userRepository.findById(DEFAULT_USER_ID)
            .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Problem problem = Problem.builder()
            .title(request.getTitle())
            .contentObjectKey(null)
            .questionType(request.getQuestionType())
            .difficulty(request.getDifficulty())
            .status(request.getStatus())
            .timeLimit(request.getTimeLimit())
            .memoryLimit(request.getMemoryLimit())
            .createdBy(createdBy)
            .build();

        Problem savedProblem = problemRepository.save(problem);
        String contentObjectKey = "problems/" + savedProblem.getId() + "/content.txt";
        minioService.saveText(request.getContent(), contentObjectKey);
        savedProblem.setContentObjectKey(contentObjectKey);

        return toResponse(problemRepository.save(savedProblem));
    }

    public String addSchema(Long problemId, MultipartFile file) {
        Problem problem = getProblemEntity(problemId);

        String filename = "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;
        minioService.uploadFile(file, objectKey);

        Schema schema = Schema.builder()
            .problem(problem)
            .name(filename)
            .schemaObjectKey(objectKey)
            .build();

        schemaRepository.save(schema);
        return objectKey;
    }

    public String addSchemaFromText(Long problemId, String name, String content) {
        Problem problem = getProblemEntity(problemId);


        String filename = "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;

        minioService.saveText(content, objectKey);

        Schema schema = Schema.builder()
            .problem(problem)
            .name(filename)
            .schemaObjectKey(objectKey)
            .build();

        schemaRepository.save(schema);
        return objectKey;
    }

    public List<ProblemSummaryResponse> getAllProblems() {
        return problemRepository.findAll().stream()
            .map(this::toSummary)
                .toList();
    }

    public ProblemResponse getProblemById(Long id) {
        return toResponse(getProblemEntity(id));
    }

    public ProblemResponse updateProblem(Long id, UpdateProblemRequest request) {
        Problem problem = getProblemEntity(id);
        String contentObjectKey = problem.getContentObjectKey();

        if (request.getTitle() != null) {
            problem.setTitle(request.getTitle());
        }
        if (request.getQuestionType() != null) {
            problem.setQuestionType(request.getQuestionType());
        }
        if (request.getDifficulty() != null) {
            problem.setDifficulty(request.getDifficulty());
        }
        if (request.getStatus() != null) {
            problem.setStatus(request.getStatus());
        }
        if (request.getTimeLimit() != null) {
            problem.setTimeLimit(request.getTimeLimit());
        }
        if (request.getMemoryLimit() != null) {
            problem.setMemoryLimit(request.getMemoryLimit());
        }

        Problem savedProblem = problemRepository.save(problem);

        if (request.getContent() != null) {
            minioService.saveText(request.getContent(), contentObjectKey);
        }

        return toResponse(savedProblem);
    }

    public void deleteProblem(Long id) {
        Problem problem = getProblemEntity(id);
        problemRepository.delete(problem);
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private ProblemResponse toResponse(Problem problem) {
        return ProblemResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
            .content(minioService.readText(problem.getContentObjectKey()))
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .memoryLimit(problem.getMemoryLimit())
                .createdAt(problem.getCreatedAt())
                .createdById(problem.getCreatedBy() == null ? null : problem.getCreatedBy().getId())
                .build();
    }

    private ProblemSummaryResponse toSummary(Problem problem) {
        return ProblemSummaryResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .build();
    }

}