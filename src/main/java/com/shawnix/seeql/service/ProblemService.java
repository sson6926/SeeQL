package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProblemService {

    private static final long DEFAULT_USER_ID = 1L;

    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    private final MinioService minioService;

    public ProblemResponse createProblem(CreateProblemRequest request) {
        User createdBy = userRepository.findById(DEFAULT_USER_ID)
            .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Problem problem = Problem.builder()
                .title(request.getTitle())
                .content(null)
                .questionType(request.getQuestionType())
                .difficulty(request.getDifficulty())
                .status(request.getStatus())
                .timeLimit(request.getTimeLimit())
                .memoryLimit(request.getMemoryLimit())
                .createdBy(createdBy)
                .build();

        Problem savedProblem = problemRepository.save(problem);
        String contentKey = new StringBuilder("problems/").append(savedProblem.getId()).append("/content.txt").toString();
        minioService.saveText(request.getContent(), contentKey);
        savedProblem.setContent(contentKey);

        return toResponse(problemRepository.save(savedProblem));
    }

    public List<ProblemResponse> getAllProblems() {
        return problemRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public ProblemResponse getProblemById(Long id) {
        return toResponse(getProblemEntity(id));
    }

    public ProblemResponse updateProblem(Long id, CreateProblemRequest request) {
        Problem problem = getProblemEntity(id);
        String contentKey = problem.getContent();

        problem.setTitle(request.getTitle());
        problem.setQuestionType(request.getQuestionType());
        problem.setDifficulty(request.getDifficulty());
        problem.setStatus(request.getStatus());
        problem.setTimeLimit(request.getTimeLimit());
        problem.setMemoryLimit(request.getMemoryLimit());

        Problem savedProblem = problemRepository.save(problem);

        minioService.saveText(request.getContent(), contentKey);

        return toResponse(problemRepository.save(savedProblem));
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
        String content;
        try {
            content = minioService.readText(problem.getContent());
        } catch (Exception e) {
            throw new RuntimeException("Failed to read problem content from MinIO", e);
        }

        return ProblemResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .content(content)
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .memoryLimit(problem.getMemoryLimit())
                .createdAt(problem.getCreatedAt())
                .createdById(problem.getCreatedBy() == null ? null : problem.getCreatedBy().getId())
                .build();
    }
}