package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProblemService {
    private static final long DEFAULT_USER_ID = 1L;

    private final ProblemRepository problemRepository;

    public ProblemResponse createProblem(CreateProblemRequest request) {
        Problem problem = Problem.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .difficulty(request.getDifficulty())
                .status(request.getStatus())
                .timeLimit(request.getTimeLimit())
                .memoryLimit(request.getMemoryLimit())
                .schemaId(request.getSchemaId())
                .solutionOutput(request.getSolutionOutput())
                .build();
        problem.setCreatorId(DEFAULT_USER_ID);
        return toResponse(problemRepository.save(problem));
    }

    public List<ProblemSummaryResponse> getAllProblems() {
        return problemRepository.findAll().stream().map(this::toSummary).toList();
    }

    public ProblemResponse getProblemById(Long id) {
        return toResponse(getProblemEntity(id));
    }

    public ProblemResponse updateProblem(Long id, UpdateProblemRequest request) {
        Problem problem = getProblemEntity(id);
        if (request.getTitle() != null) problem.setTitle(request.getTitle());
        if (request.getContent() != null) problem.setContent(request.getContent());
        if (request.getDifficulty() != null) problem.setDifficulty(request.getDifficulty());
        if (request.getStatus() != null) problem.setStatus(request.getStatus());
        if (request.getTimeLimit() != null) problem.setTimeLimit(request.getTimeLimit());
        if (request.getMemoryLimit() != null) problem.setMemoryLimit(request.getMemoryLimit());
        if (request.getSchemaId() != null) problem.setSchemaId(request.getSchemaId());
        if (request.getSolutionOutput() != null) problem.setSolutionOutput(request.getSolutionOutput());
        problem.setUpdaterId(DEFAULT_USER_ID);
        return toResponse(problemRepository.save(problem));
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
                .content(problem.getContent())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .memoryLimit(problem.getMemoryLimit())
                .schemaId(problem.getSchemaId())
                .solutionOutput(problem.getSolutionOutput())
                .createdAt(problem.getCreatedAt())
                .creatorId(problem.getCreatorId())
                .build();
    }

    private ProblemSummaryResponse toSummary(Problem problem) {
        return ProblemSummaryResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .difficulty(problem.getDifficulty())
                .build();
    }
}
