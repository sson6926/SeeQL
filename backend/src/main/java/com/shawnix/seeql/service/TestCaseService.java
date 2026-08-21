package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TestCaseService {
    private final TestCaseRepository testCaseRepository;
    private final ProblemRepository problemRepository;

    public TestCaseResponse addTestCase(Long problemId, MultipartFile seedFile, Boolean isSample) {
        requireProblem(problemId);
        TestCase testCase = TestCase.builder()
                .problemId(problemId)
                .seedData(seedFile == null ? null : readFile(seedFile))
                .isSample(Boolean.TRUE.equals(isSample))
                .build();
        return toResponse(testCaseRepository.save(testCase));
    }

    public TestCaseResponse addTestCaseFromText(Long problemId, AddTestCaseRequest request) {
        requireProblem(problemId);
        TestCase testCase = TestCase.builder()
                .problemId(problemId)
                .seedData(request.getSeedData())
                .isSample(request.getIsSample())
                .build();
        return toResponse(testCaseRepository.save(testCase));
    }

    public List<TestCaseResponse> getTestCasesByProblemId(Long problemId) {
        requireProblem(problemId);
        return testCaseRepository.findByProblemId(problemId).stream().map(this::toResponse).toList();
    }

    public TestCaseResponse getTestCaseById(Long problemId, Long id) {
        return toResponse(getTestCase(problemId, id));
    }

    public TestCaseResponse updateTestCase(Long problemId, Long id, UpdateTestCaseRequest request) {
        TestCase testCase = getTestCase(problemId, id);
        if (request.getSeedData() != null) testCase.setSeedData(request.getSeedData());
        if (request.getIsSample() != null) testCase.setIsSample(request.getIsSample());
        return toResponse(testCaseRepository.save(testCase));
    }

    public void deleteTestCase(Long problemId, Long id) {
        testCaseRepository.delete(getTestCase(problemId, id));
    }

    private void requireProblem(Long problemId) {
        if (!problemRepository.existsById(problemId)) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }
    }

    private TestCase getTestCase(Long problemId, Long id) {
        return testCaseRepository.findByIdAndProblemId(id, problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private String readFile(MultipartFile file) {
        try {
            return new String(file.getBytes(), StandardCharsets.UTF_8);
        } catch (IOException exception) {
            throw new IllegalArgumentException("Cannot read seed file", exception);
        }
    }

    private TestCaseResponse toResponse(TestCase testCase) {
        return TestCaseResponse.builder()
                .id(testCase.getId())
                .problemId(testCase.getProblemId())
                .seedData(testCase.getSeedData())
                .isSample(testCase.getIsSample())
                .createdAt(testCase.getCreatedAt())
                .build();
    }
}
