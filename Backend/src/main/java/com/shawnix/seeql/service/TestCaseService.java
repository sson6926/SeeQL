package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TestCaseService {

    private final TestCaseRepository testCaseRepository;
    private final ProblemRepository problemRepository;
    private final MinioService minioService;

    public TestCaseResponse addTestCase(Long problemId, MultipartFile seedFile, MultipartFile expectedFile, Boolean isSample) {
        Problem problem = getProblemEntity(problemId);

        TestCase testCase = TestCase.builder()
                .problem(problem)
                .isSample(isSample == null ? false : isSample)
                .build();

        TestCase saved = testCaseRepository.save(testCase);

        String seedKey = null;
        String expectedKey = null;

        if (seedFile != null) {
            seedKey = "problems/" + problemId + "/testcases/" + saved.getId() + "/seed.txt";
            minioService.uploadFile(seedFile, seedKey);
            saved.setSeedObjectKey(seedKey);
        }

        if (expectedFile != null) {
            expectedKey = "problems/" + problemId + "/testcases/" + saved.getId() + "/expected.txt";
            minioService.uploadFile(expectedFile, expectedKey);
            saved.setExpectedOutputObjectKey(expectedKey);
        }

        TestCase finalSaved = testCaseRepository.save(saved);
        return toResponse(finalSaved);
    }

    public TestCaseResponse addTestCaseFromText(Long problemId, AddTestCaseRequest request) {
        Problem problem = getProblemEntity(problemId);

        TestCase testCase = TestCase.builder()
                .problem(problem)
                .isSample(request.getIsSample())
                .build();

        TestCase saved = testCaseRepository.save(testCase);

        String seedKey = null;
        String expectedKey = null;

        if (request.getSeed() != null) {
            seedKey = "problems/" + problemId + "/testcases/" + saved.getId() + "/seed.txt";
            minioService.saveText(request.getSeed(), seedKey);
            saved.setSeedObjectKey(seedKey);
        }

        if (request.getExpectedOutput() != null) {
            expectedKey = "problems/" + problemId + "/testcases/" + saved.getId() + "/expected.txt";
            minioService.saveText(request.getExpectedOutput(), expectedKey);
            saved.setExpectedOutputObjectKey(expectedKey);
        }

        TestCase finalSaved = testCaseRepository.save(saved);
        return toResponse(finalSaved);
    }

    public List<TestCaseResponse> getTestCasesByProblemId(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        return testCaseRepository.findByProblem(problem).stream()
                .map(this::toResponse)
                .toList();
    }

    public TestCaseResponse getTestCaseById(Long id) {
        TestCase testCase = testCaseRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(testCase);
    }

    public TestCaseResponse updateTestCase(Long problemId, Long id, UpdateTestCaseRequest request) {
        Problem problem = getProblemEntity(problemId);
        TestCase testCase = testCaseRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));

        if (!testCase.getProblem().getId().equals(problem.getId())) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }

        if (request.getIsSample() != null) {
            testCase.setIsSample(request.getIsSample());
        }

        TestCase saved = testCaseRepository.save(testCase);

        if (request.getSeed() != null) {
            String seedKey = saved.getSeedObjectKey() != null ? saved.getSeedObjectKey() : "problems/" + problemId + "/testcases/" + saved.getId() + "/seed.txt";
            minioService.saveText(request.getSeed(), seedKey);
            saved.setSeedObjectKey(seedKey);
        }

        if (request.getExpectedOutput() != null) {
            String expectedKey = saved.getExpectedOutputObjectKey() != null ? saved.getExpectedOutputObjectKey() : "problems/" + problemId + "/testcases/" + saved.getId() + "/expected.txt";
            minioService.saveText(request.getExpectedOutput(), expectedKey);
            saved.setExpectedOutputObjectKey(expectedKey);
        }

        TestCase finalSaved = testCaseRepository.save(saved);
        return toResponse(finalSaved);
    }

    public void deleteTestCase(Long problemId, Long id) {
        Problem problem = getProblemEntity(problemId);
        TestCase testCase = testCaseRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));

        if (!testCase.getProblem().getId().equals(problem.getId())) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }

        testCaseRepository.delete(testCase);
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private TestCaseResponse toResponse(TestCase testCase) {
        return TestCaseResponse.builder()
                .id(testCase.getId())
                .seedObjectKey(testCase.getSeedObjectKey())
                .expectedOutputObjectKey(testCase.getExpectedOutputObjectKey())
                .isSample(testCase.getIsSample())
                .problemId(testCase.getProblem() == null ? null : testCase.getProblem().getId())
                .createdAt(testCase.getCreatedAt())
                .build();
    }
}
