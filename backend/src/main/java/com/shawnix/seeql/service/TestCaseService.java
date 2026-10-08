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
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TestCaseService {
    private final TestCaseRepository testCaseRepository;
    private final ProblemRepository problemRepository;
    private final MinioService minioService;

    @Transactional
    public TestCaseResponse addTestCase(Long problemId, MultipartFile seedFile, Boolean isSample) {
        Problem problem = lockProblem(problemId);
        TestCase testCase = TestCase.builder().problem(problem)
                .isSample(Boolean.TRUE.equals(isSample)).build();
        testCaseRepository.save(testCase);
        String uploadedSeed = null;
        if (seedFile != null) {
            String key = seedKey(testCase);
            minioService.uploadFile(seedFile, key);
            testCase.setSeedDataKey(key);
            // Read back through MinIO so the response shows exactly what was stored,
            // and a binary upload surfaces as null instead of a mojibake string.
            uploadedSeed = readSeedText(key);
        }
        return toResponse(testCase, uploadedSeed);
    }

    @Transactional
    public TestCaseResponse addTestCaseFromText(Long problemId, AddTestCaseRequest request) {
        Problem problem = lockProblem(problemId);
        TestCase testCase = TestCase.builder().problem(problem)
                .isSample(Boolean.TRUE.equals(request.getIsSample())).build();
        testCaseRepository.save(testCase);
        if (request.getSeed() != null) {
            String key = seedKey(testCase);
            minioService.saveText(request.getSeed(), key);
            testCase.setSeedDataKey(key);
        }
        return toResponse(testCase);
    }

    public List<TestCaseResponse> getTestCasesByProblemId(Long problemId) {
        problemRepository.findByIdAndDeletedAtIsNull(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return testCaseRepository.findByProblem_Id(problemId).stream().map(this::toResponse).toList();
    }

    public TestCaseResponse getTestCaseById(Long problemId, Long id) {
        problemRepository.findByIdAndDeletedAtIsNull(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(getTestCase(problemId, id));
    }

    @Transactional
    public TestCaseResponse updateTestCase(Long problemId, Long id, UpdateTestCaseRequest request) {
        lockProblem(problemId);
        TestCase testCase = getTestCase(problemId, id);
        if (request.getIsSample() != null) testCase.setIsSample(request.getIsSample());
        if (request.getSeed() != null) {
            String key = testCase.getSeedDataKey() == null ? seedKey(testCase) : testCase.getSeedDataKey();
            minioService.saveText(request.getSeed(), key);
            testCase.setSeedDataKey(key);
        }
        return toResponse(testCase);
    }

    @Transactional
    public void deleteTestCase(Long problemId, Long id) {
        lockProblem(problemId);
        TestCase testCase = getTestCase(problemId, id);
        testCaseRepository.delete(testCase);
    }

    private Problem lockProblem(Long id) {
        return problemRepository.findActiveByIdForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private TestCase getTestCase(Long problemId, Long id) {
        return testCaseRepository.findByIdAndProblem_Id(id, problemId)
                .orElseThrow(() -> new AppException(ErrorCode.TEST_CASE_NOT_FOUND));
    }

    private String seedKey(TestCase testCase) {
        return "problems/" + testCase.getProblem().getId() + "/testcases/" + testCase.getId() + "/seed.txt";
    }

    private TestCaseResponse toResponse(TestCase testCase) {
        return toResponse(testCase, readSeedText(testCase.getSeedDataKey()));
    }

    private TestCaseResponse toResponse(TestCase testCase, String seed) {
        return TestCaseResponse.builder().id(testCase.getId())
                .isSample(testCase.getIsSample()).seed(seed)
                .problemId(testCase.getProblem().getId()).createdAt(testCase.getCreatedAt()).build();
    }

    // Seed files are text SQL; anything that is not valid UTF-8 is treated as absent
    // rather than returned as a broken string.
    private String readSeedText(String seedDataKey) {
        if (seedDataKey == null) {
            return null;
        }
        byte[] bytes = minioService.readBytes(seedDataKey);
        if (bytes == null) {
            return null;
        }
        var decoder = StandardCharsets.UTF_8.newDecoder()
                .onMalformedInput(CodingErrorAction.REPORT)
                .onUnmappableCharacter(CodingErrorAction.REPORT);
        try {
            return decoder.decode(ByteBuffer.wrap(bytes)).toString();
        } catch (CharacterCodingException e) {
            return null;
        }
    }
}
