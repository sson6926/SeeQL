package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveJudgingConfigurationRequest;
import com.shawnix.seeql.dto.request.problem.admin.UpdateDialectStatusRequest;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.dto.response.problem.admin.AdminProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.admin.AdminProblemSummaryResponse;
import com.shawnix.seeql.dto.response.problem.admin.DialectInfoResponse;
import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.entity.ProblemTopic;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.entity.Topic;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.judge.ExpectedOutputPreparation;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.ProblemDialectRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.repository.TopicRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.util.ProblemSlug;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.sql.SQLIntegrityConstraintViolationException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class AdminProblemService {

    private static final long MAX_JUDGING_TIME_LIMIT_MS = 30_000L;
    private static final int MAX_JUDGING_TEST_CASES = 100;

    private final ProblemRepository problemRepository;
    private final ProblemDialectRepository problemDialectRepository;
    private final TestCaseRepository testCaseRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;
    private final ContestProblemRepository contestProblemRepository;
    private final MinioService minioService;
    private final ExpectedOutputPreparation expectedOutputs;

    @Transactional
    public AdminProblemDetailResponse createProblem(CreateProblemRequest request, Long adminId) {
        String requestedSlug = ProblemSlug.normalize(request.getSlug());
        if (requestedSlug.isEmpty() || requestedSlug.length() > 300) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        User createdBy = userRepository.findByIdAndDeletedAtIsNull(adminId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        if (problemRepository.existsBySlug(requestedSlug)) {
            throw new AppException(ErrorCode.SLUG_CONFLICT);
        }
        if (request.getStatus() != null && request.getStatus() != QuestionStatus.DRAFT) {
            throw new AppException(ErrorCode.PROBLEM_CREATE_MUST_BE_DRAFT);
        }

        Problem problem = Problem.builder()
                .title(request.getTitle())
                .slug(requestedSlug)
                .questionType(request.getQuestionType())
                .difficulty(request.getDifficulty())
                .status(QuestionStatus.DRAFT)
                .visibility(request.getVisibility() != null ? request.getVisibility() : ProblemVisibility.PUBLIC)
                .timeLimit(request.getTimeLimit())
                .createdBy(createdBy)
                .build();

        Problem savedProblem;
        try {
            // Another request can claim the slug after the availability check.
            savedProblem = problemRepository.saveAndFlush(problem);
        } catch (DataIntegrityViolationException exception) {
            if (exception.getMostSpecificCause() instanceof SQLIntegrityConstraintViolationException sql
                    && sql.getErrorCode() == 1062) { // MySQL duplicate key
                throw new AppException(ErrorCode.SLUG_CONFLICT);
            }
            throw exception;
        }
        replaceTopics(savedProblem, request.getTopicIds() == null ? Set.of() : request.getTopicIds());

        String contentKey = "problems/" + savedProblem.getId() + "/content.txt";
        minioService.saveText(request.getContent(), contentKey);
        savedProblem.setContentKey(contentKey);

        return toDetailResponse(savedProblem);
    }

    public PaginationResponse<AdminProblemSummaryResponse> getProblems(
            Long topicId,
            Difficulty difficulty,
            QuestionStatus status,
            ProblemVisibility visibility,
            String keyword,
            Pageable pageable
    ) {
        return getProblems(topicId, difficulty, status, visibility, keyword, false, null, pageable);
    }

    public PaginationResponse<AdminProblemSummaryResponse> getProblems(
            Long topicId,
            Difficulty difficulty,
            QuestionStatus status,
            ProblemVisibility visibility,
            String keyword,
            UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        return getProblems(topicId, difficulty, status, visibility, keyword, false, authenticatedUser, pageable);
    }

    public PaginationResponse<AdminProblemSummaryResponse> getProblems(
            Long topicId,
            Difficulty difficulty,
            QuestionStatus status,
            ProblemVisibility visibility,
            String keyword,
            boolean mine,
            UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        if (topicId != null && !topicRepository.existsById(topicId)) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }

        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Long createdById = (mine && authenticatedUser != null) ? authenticatedUser.id() : null;
        Long viewerId = isTeacherOnly(authenticatedUser) ? authenticatedUser.id() : null;

        Page<Problem> page = problemRepository.searchAdmin(
                topicId, difficulty, status, visibility, normalizedKeyword, createdById, viewerId, pageable
        );

        List<Long> problemIds = page.getContent().stream().map(Problem::getId).toList();
        Map<Long, List<TopicRefResponse>> topicsMap = getTopicSummaries(problemIds);

        return PaginationResponse.from(page, problem -> toSummaryResponse(problem, topicsMap.getOrDefault(problem.getId(), List.of())));
    }

    public AdminProblemDetailResponse getProblemById(Long problemId) {
        Problem problem = getActiveProblem(problemId);
        return toDetailResponse(problem);
    }

    public AdminProblemDetailResponse getProblemBySlug(String slug) {
        Problem problem = problemRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toDetailResponse(problem);
    }

    @Transactional
    public AdminProblemDetailResponse updateProblem(Long problemId, UpdateProblemRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);

        QuestionStatus previousStatus = problem.getStatus();
        QuestionType previousQuestionType = problem.getQuestionType();
        Long previousTimeLimit = problem.getTimeLimit();

        if (request.getTitle() != null) {
            problem.setTitle(request.getTitle());
        }
        if (request.getQuestionType() != null) {
            problem.setQuestionType(request.getQuestionType());
        }
        if (request.getDifficulty() != null) {
            problem.setDifficulty(request.getDifficulty());
        }
        if (request.getVisibility() != null) {
            problem.setVisibility(request.getVisibility());
        }
        if (request.getTimeLimit() != null) {
            problem.setTimeLimit(request.getTimeLimit());
        }
        if (request.getTopicIds() != null) {
            replaceTopics(problem, request.getTopicIds());
        }
        if (request.getContent() != null) {
            String contentKey = problem.getContentKey() == null
                    ? "problems/" + problemId + "/content.txt" : problem.getContentKey();
            minioService.saveText(request.getContent(), contentKey);
            problem.setContentKey(contentKey);
        }

        QuestionStatus targetStatus = request.getStatus() != null ? request.getStatus() : previousStatus;
        boolean judgingParamsChanged = !Objects.equals(previousQuestionType, problem.getQuestionType())
                || !Objects.equals(previousTimeLimit, problem.getTimeLimit());

        if (judgingParamsChanged) {
            invalidateAllDialectsExpectedOutputs(problem);
        }

        if (request.getStatus() == QuestionStatus.PUBLISHED) {
            if (previousStatus != QuestionStatus.PUBLISHED || judgingParamsChanged) {
                prepareExpectedOutputsForPublish(problem);
            }
            problem.setStatus(QuestionStatus.PUBLISHED);
        } else if (request.getStatus() != null) {
            problem.setStatus(targetStatus);
        } else if (previousStatus == QuestionStatus.PUBLISHED && judgingParamsChanged) {
            problem.setStatus(QuestionStatus.DRAFT);
        }

        return toDetailResponse(problem);
    }

    public record PublishTarget(Long problemId, String title, String slug) {}

    public PublishTarget validateReadyForPublish(Long problemId, UserPrincipal authenticatedUser) {
        Problem problem = getActiveProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        validateJudgingStructureForPublish(problem);
        return new PublishTarget(problem.getId(), problem.getTitle(), problem.getSlug());
    }

    @Transactional
    public AdminProblemDetailResponse publishProblem(Long problemId, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        prepareExpectedOutputsForPublish(problem);
        problem.setStatus(QuestionStatus.PUBLISHED);
        return toDetailResponse(problem);
    }

    @Transactional
    public AdminProblemDetailResponse publishProblem(Long problemId) {
        return publishProblem(problemId, null);
    }

    @Transactional
    public void deleteProblem(Long problemId, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        if (contestProblemRepository.existsByProblem_IdAndContest_DeletedAtIsNull(problemId)) {
            throw new AppException(ErrorCode.CANNOT_DELETE_PROBLEM_IN_CONTEST);
        }
        problem.setDeletedAt(LocalDateTime.now());
        problemRepository.save(problem);
    }

    public List<DialectInfoResponse> getDialects(Long problemId) {
        getActiveProblem(problemId);
        return loadDialectInfos(problemId);
    }

    @Transactional
    public DialectInfoResponse updateDialectStatus(Long problemId, SqlDialect dialect, UpdateDialectStatusRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));

        boolean wasActive = Boolean.TRUE.equals(pd.getIsActive());
        boolean nextActive = Boolean.TRUE.equals(request.getIsActive());
        pd.setIsActive(nextActive);
        problemDialectRepository.saveAndFlush(pd);

        if (problem.getStatus() == QuestionStatus.PUBLISHED && wasActive != nextActive) {
            boolean activatingWithoutHashes = nextActive && !hasCompleteExpectedOutputs(pd);
            boolean noActiveDialectsRemaining = !nextActive
                    && problemDialectRepository.findByProblem_IdAndIsActiveTrue(problemId).isEmpty();
            if (activatingWithoutHashes || noActiveDialectsRemaining) {
                problem.setStatus(QuestionStatus.DRAFT);
            }
        }
        return toDialectInfo(pd);
    }

    @Transactional
    public void deleteDialect(Long problemId, SqlDialect dialect, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));
        problemDialectRepository.delete(pd);
        problemDialectRepository.flush();
        if (problem.getStatus() == QuestionStatus.PUBLISHED
                && problemDialectRepository.findByProblem_IdAndIsActiveTrue(problemId).isEmpty()) {
            problem.setStatus(QuestionStatus.DRAFT);
        }
    }

    @Transactional
    public void saveJudgingConfiguration(Long problemId, SqlDialect dialect,
                                         SaveJudgingConfigurationRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);
        if (request.schema() != null) {
            String key = schemaKey(problemId, dialect);
            minioService.saveText(request.schema(), key);
            pd.setSchemaContentKey(key);
        }
        if (request.solution() != null) {
            String key = solutionKey(problemId, dialect);
            minioService.saveText(request.solution(), key);
            pd.setSolutionQueryKey(key);
        }
        if (request.testCases() != null) {
            replaceTestCases(pd, request.testCases());
        }
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
    }

    @Transactional
    public int rebuildExpectedOutputs(Long problemId, SqlDialect dialect, boolean missingOnly,
                                      UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));
        List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(pd.getId());
        if (missingOnly && tests.stream().allMatch(test -> test.getExpectedHash() != null
                && (!Boolean.TRUE.equals(test.getIsSample()) || test.getExpectedOutputKey() != null))) {
            return 0;
        }
        return expectedOutputs.refresh(pd, tests);
    }

    private void replaceTestCases(ProblemDialect dialect, List<SaveJudgingConfigurationRequest.Case> requested) {
        var remaining = new HashMap<Long, TestCase>();
        for (TestCase test : testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId())) {
            remaining.put(test.getId(), test);
        }
        for (var input : requested) {
            TestCase test;
            if (input.id() == null) {
                test = testCaseRepository.save(TestCase.builder()
                        .dialect(dialect)
                        .isSample(input.isSample())
                        .orderIndex(input.orderIndex())
                        .build());
            } else {
                test = remaining.remove(input.id());
                if (test == null) {
                    throw new AppException(ErrorCode.TEST_CASE_NOT_FOUND);
                }
                test.setIsSample(input.isSample());
                test.setOrderIndex(input.orderIndex());
            }
            if (input.seed() != null) {
                String key = testCaseKey(dialect.getProblem().getId(), dialect.getDialect(), test.getId());
                minioService.saveText(input.seed(), key);
                test.setSeedDataKey(key);
            }
        }
        testCaseRepository.deleteAll(remaining.values());
        testCaseRepository.flush();
    }

    private void invalidateJudgingOutputsAndDemoteToDraft(Problem problem, ProblemDialect dialect) {
        List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId());
        tests.forEach(test -> {
            test.setExpectedHash(null);
            test.setExpectedOutputKey(null);
        });
        if (problem.getStatus() == QuestionStatus.PUBLISHED) {
            problem.setStatus(QuestionStatus.DRAFT);
        }
    }

    private void invalidateAllDialectsExpectedOutputs(Problem problem) {
        for (ProblemDialect dialect : problemDialectRepository.findByProblem_Id(problem.getId())) {
            List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId());
            tests.forEach(test -> {
                test.setExpectedHash(null);
                test.setExpectedOutputKey(null);
            });
        }
    }

    private boolean hasAllExpectedHashes(List<TestCase> tests) {
        return !tests.isEmpty() && tests.stream().allMatch(test -> test.getExpectedHash() != null
                && (!Boolean.TRUE.equals(test.getIsSample()) || test.getExpectedOutputKey() != null));
    }

    private boolean hasCompleteExpectedOutputs(ProblemDialect dialect) {
        if (dialect.getSchemaContentKey() == null || dialect.getSchemaContentKey().isBlank()
                || dialect.getSolutionQueryKey() == null || dialect.getSolutionQueryKey().isBlank()) {
            return false;
        }
        List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId());
        if (tests.isEmpty() || tests.size() > MAX_JUDGING_TEST_CASES) {
            return false;
        }
        if (!expectedOutputs.isEnabled()) {
            return true;
        }
        return hasAllExpectedHashes(tests);
    }

    private List<ProblemDialect> validateJudgingStructureForPublish(Problem problem) {
        if (problem.getQuestionType() != QuestionType.QUERY) {
            throw new AppException(ErrorCode.UNSUPPORTED_JUDGING_QUESTION_TYPE);
        }
        if (problem.getTimeLimit() == null || problem.getTimeLimit() <= 0 || problem.getTimeLimit() > MAX_JUDGING_TIME_LIMIT_MS) {
            throw new AppException(ErrorCode.INVALID_JUDGING_TIME_LIMIT);
        }
        List<ProblemDialect> activeDialects = problemDialectRepository.findByProblem_IdAndIsActiveTrue(problem.getId()).stream()
                .sorted(Comparator.comparing(pd -> pd.getDialect().name()))
                .toList();
        if (activeDialects.isEmpty()) {
            throw new AppException(ErrorCode.PROBLEM_PUBLISH_REQUIRES_ACTIVE_DIALECT);
        }
        for (ProblemDialect dialect : activeDialects) {
            if (dialect.getSchemaContentKey() == null || dialect.getSchemaContentKey().isBlank()) {
                throw new AppException(ErrorCode.PROBLEM_SCHEMA_MISSING);
            }
            if (dialect.getSolutionQueryKey() == null || dialect.getSolutionQueryKey().isBlank()) {
                throw new AppException(ErrorCode.INVALID_JUDGING_CONFIGURATION);
            }
            List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId());
            if (tests.isEmpty() || tests.size() > MAX_JUDGING_TEST_CASES) {
                throw new AppException(ErrorCode.INVALID_JUDGING_CONFIGURATION);
            }
        }
        return activeDialects;
    }

    private void prepareExpectedOutputsForPublish(Problem problem) {
        List<ProblemDialect> activeDialects = validateJudgingStructureForPublish(problem);
        for (ProblemDialect dialect : activeDialects) {
            List<TestCase> tests = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(dialect.getId());
            if (!hasAllExpectedHashes(tests)) {
                expectedOutputs.refresh(dialect, tests);
            }
        }
    }

    @Transactional
    public String saveSchema(Long problemId, SqlDialect dialect, String schemaContent, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        String key = schemaKey(problemId, dialect);
        minioService.saveText(schemaContent, key);
        pd.setSchemaContentKey(key);
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
        return schemaContent;
    }

    @Transactional
    public String saveSchemaFile(Long problemId, SqlDialect dialect, MultipartFile file, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        String key = schemaKey(problemId, dialect);
        minioService.uploadFile(file, key);
        pd.setSchemaContentKey(key);
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
        return minioService.readText(key);
    }

    public String getSchema(Long problemId, SqlDialect dialect) {
        getActiveProblem(problemId);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.SCHEMA_NOT_FOUND));
        if (pd.getSchemaContentKey() == null) {
            throw new AppException(ErrorCode.SCHEMA_NOT_FOUND);
        }
        return minioService.readText(pd.getSchemaContentKey());
    }

    @Transactional
    public void saveSolution(Long problemId, SqlDialect dialect, String solutionSql, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        String key = solutionKey(problemId, dialect);
        minioService.saveText(solutionSql, key);
        pd.setSolutionQueryKey(key);
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
    }

    public String getSolution(Long problemId, SqlDialect dialect) {
        getActiveProblem(problemId);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.SOLUTION_NOT_FOUND));
        if (pd.getSolutionQueryKey() == null) {
            throw new AppException(ErrorCode.SOLUTION_NOT_FOUND);
        }
        return minioService.readText(pd.getSolutionQueryKey());
    }

    public List<TestCaseResponse> getTestCases(Long problemId, SqlDialect dialect) {
        getActiveProblem(problemId);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));

        return testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(pd.getId()).stream()
                .map(this::toTestCaseResponse)
                .toList();
    }

    @Transactional
    public TestCaseResponse addTestCase(Long problemId, SqlDialect dialect, AddTestCaseRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        TestCase testCase = TestCase.builder()
                .dialect(pd)
                .isSample(Boolean.TRUE.equals(request.getIsSample()))
                .orderIndex(request.getOrderIndex() != null ? request.getOrderIndex() : 0)
                .build();
        testCaseRepository.save(testCase);

        if (request.getSeed() != null) {
            String key = testCaseKey(problemId, dialect, testCase.getId());
            minioService.saveText(request.getSeed(), key);
            testCase.setSeedDataKey(key);
        }
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
        return toTestCaseResponse(testCase);
    }

    @Transactional
    public TestCaseResponse addTestCaseFile(Long problemId, SqlDialect dialect, MultipartFile seedFile, Boolean isSample, Integer orderIndex, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        TestCase testCase = TestCase.builder()
                .dialect(pd)
                .isSample(Boolean.TRUE.equals(isSample))
                .orderIndex(orderIndex != null ? orderIndex : 0)
                .build();
        testCaseRepository.save(testCase);

        if (seedFile != null && !seedFile.isEmpty()) {
            String key = testCaseKey(problemId, dialect, testCase.getId());
            minioService.uploadFile(seedFile, key);
            testCase.setSeedDataKey(key);
        }
        invalidateJudgingOutputsAndDemoteToDraft(problem, pd);
        return toTestCaseResponse(testCase);
    }

    @Transactional
    public TestCaseResponse updateTestCase(Long problemId, Long testCaseId, UpdateTestCaseRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        TestCase testCase = testCaseRepository.findByIdAndDialect_Problem_Id(testCaseId, problemId)
                .orElseThrow(() -> new AppException(ErrorCode.TEST_CASE_NOT_FOUND));

        if (request.getIsSample() != null) {
            testCase.setIsSample(request.getIsSample());
        }
        if (request.getOrderIndex() != null) {
            testCase.setOrderIndex(request.getOrderIndex());
        }
        if (request.getSeed() != null) {
            SqlDialect dialect = testCase.getDialect().getDialect();
            String key = testCaseKey(problemId, dialect, testCase.getId());
            minioService.saveText(request.getSeed(), key);
            testCase.setSeedDataKey(key);
        }
        invalidateJudgingOutputsAndDemoteToDraft(problem, testCase.getDialect());
        return toTestCaseResponse(testCase);
    }

    public TestCaseResponse getTestCase(Long problemId, Long testCaseId) {
        getActiveProblem(problemId);
        TestCase testCase = testCaseRepository.findByIdAndDialect_Problem_Id(testCaseId, problemId)
                .orElseThrow(() -> new AppException(ErrorCode.TEST_CASE_NOT_FOUND));
        return toTestCaseResponse(testCase);
    }

    @Transactional
    public void deleteTestCase(Long problemId, Long testCaseId, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        TestCase testCase = testCaseRepository.findByIdAndDialect_Problem_Id(testCaseId, problemId)
                .orElseThrow(() -> new AppException(ErrorCode.TEST_CASE_NOT_FOUND));
        ProblemDialect dialect = testCase.getDialect();
        testCaseRepository.delete(testCase);
        testCaseRepository.flush();
        invalidateJudgingOutputsAndDemoteToDraft(problem, dialect);
    }

    @Transactional
    public AdminProblemDetailResponse updateProblem(Long problemId, UpdateProblemRequest request) {
        return updateProblem(problemId, request, null);
    }

    @Transactional
    public void deleteProblem(Long problemId) {
        deleteProblem(problemId, null);
    }

    @Transactional
    public DialectInfoResponse updateDialectStatus(Long problemId, SqlDialect dialect, UpdateDialectStatusRequest request) {
        return updateDialectStatus(problemId, dialect, request, null);
    }

    @Transactional
    public void deleteDialect(Long problemId, SqlDialect dialect) {
        deleteDialect(problemId, dialect, null);
    }

    @Transactional
    public String saveSchema(Long problemId, SqlDialect dialect, String schemaContent) {
        return saveSchema(problemId, dialect, schemaContent, null);
    }

    @Transactional
    public String saveSchemaFile(Long problemId, SqlDialect dialect, MultipartFile file) {
        return saveSchemaFile(problemId, dialect, file, null);
    }

    @Transactional
    public void saveSolution(Long problemId, SqlDialect dialect, String solutionSql) {
        saveSolution(problemId, dialect, solutionSql, null);
    }

    @Transactional
    public TestCaseResponse addTestCase(Long problemId, SqlDialect dialect, AddTestCaseRequest request) {
        return addTestCase(problemId, dialect, request, null);
    }

    @Transactional
    public TestCaseResponse addTestCaseFile(Long problemId, SqlDialect dialect, MultipartFile seedFile, Boolean isSample, Integer orderIndex) {
        return addTestCaseFile(problemId, dialect, seedFile, isSample, orderIndex, null);
    }

    @Transactional
    public TestCaseResponse updateTestCase(Long problemId, Long testCaseId, UpdateTestCaseRequest request) {
        return updateTestCase(problemId, testCaseId, request, null);
    }

    @Transactional
    public void deleteTestCase(Long problemId, Long testCaseId) {
        deleteTestCase(problemId, testCaseId, null);
    }

    // --- Helper Methods ---

    private boolean isTeacherOnly(UserPrincipal authenticatedUser) {
        if (authenticatedUser == null || authenticatedUser.roles() == null) {
            return false;
        }
        return authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("TEACHER"))
                && authenticatedUser.roles().stream().noneMatch(r -> r.equalsIgnoreCase("ADMIN"));
    }

    private void checkProblemOwnerOrAdmin(Problem problem, UserPrincipal authenticatedUser) {
        if (isTeacherOnly(authenticatedUser)) {
            if (problem.getCreatedBy() == null || !problem.getCreatedBy().getId().equals(authenticatedUser.id())) {
                throw new AppException(ErrorCode.FORBIDDEN);
            }
        }
    }

    private Problem getActiveProblem(Long problemId) {
        return problemRepository.findByIdAndDeletedAtIsNull(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private Problem lockProblem(Long problemId) {
        return problemRepository.findActiveByIdForUpdate(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private ProblemDialect getOrCreateDialect(Problem problem, SqlDialect dialect) {
        return problemDialectRepository.findByProblem_IdAndDialect(problem.getId(), dialect)
                .orElseGet(() -> problemDialectRepository.save(ProblemDialect.builder()
                        .problem(problem)
                        .dialect(dialect)
                        .schemaContentKey("")
                        .solutionQueryKey("")
                        .isActive(true)
                        .build()));
    }

    private String schemaKey(Long problemId, SqlDialect dialect) {
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/schema/" + UUID.randomUUID() + ".sql";
    }

    private String solutionKey(Long problemId, SqlDialect dialect) {
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/solution/" + UUID.randomUUID() + ".sql";
    }

    private String testCaseKey(Long problemId, SqlDialect dialect, Long testCaseId) {
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/testcases/" + testCaseId + "/seed/" + UUID.randomUUID() + ".sql";
    }

    private void replaceTopics(Problem problem, Set<Long> topicIds) {
        List<Topic> topics = topicRepository.findAllById(topicIds);
        if (topics.size() != topicIds.size()) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }

        List<ProblemTopic> existing = problemTopicRepository.findAllByProblem_Id(problem.getId());
        Set<Long> existingIds = existing.stream().map(pt -> pt.getTopic().getId()).collect(Collectors.toSet());
        problemTopicRepository.deleteAll(existing.stream()
                .filter(pt -> !topicIds.contains(pt.getTopic().getId())).toList());
        problemTopicRepository.saveAll(topics.stream()
                .filter(topic -> !existingIds.contains(topic.getId()))
                .map(topic -> ProblemTopic.builder().problem(problem).topic(topic).build()).toList());
    }

    private AdminProblemDetailResponse toDetailResponse(Problem problem) {
        return AdminProblemDetailResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .slug(problem.getSlug())
                .content(minioService.readText(problem.getContentKey()))
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .visibility(problem.getVisibility())
                .timeLimit(problem.getTimeLimit())
                .createdAt(problem.getCreatedAt())
                .updatedAt(problem.getUpdatedAt())
                .author(UserRefResponse.builder()
                        .id(problem.getCreatedBy().getId())
                        .name(problem.getCreatedBy().getName())
                        .build())
                .topics(getTopicSummaries(List.of(problem.getId())).getOrDefault(problem.getId(), List.of()))
                .dialects(loadDialectInfos(problem.getId()))
                .build();
    }

    private AdminProblemSummaryResponse toSummaryResponse(Problem problem, List<TopicRefResponse> topics) {
        List<SqlDialect> supportedDialects = problemDialectRepository.findByProblem_IdAndIsActiveTrue(problem.getId()).stream()
                .map(ProblemDialect::getDialect)
                .toList();

        return AdminProblemSummaryResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .slug(problem.getSlug())
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .visibility(problem.getVisibility())
                .timeLimit(problem.getTimeLimit())
                .createdAt(problem.getCreatedAt())
                .author(problem.getCreatedBy() != null ? UserRefResponse.builder()
                        .id(problem.getCreatedBy().getId())
                        .name(problem.getCreatedBy().getName())
                        .build() : null)
                .topics(topics)
                .supportedDialects(supportedDialects)
                .build();
    }

    private List<DialectInfoResponse> loadDialectInfos(Long problemId) {
        return problemDialectRepository.findByProblem_Id(problemId).stream()
                .map(this::toDialectInfo)
                .toList();
    }

    private DialectInfoResponse toDialectInfo(ProblemDialect pd) {
        boolean hasSchema = pd.getSchemaContentKey() != null && !pd.getSchemaContentKey().isBlank();
        boolean hasSolution = pd.getSolutionQueryKey() != null && !pd.getSolutionQueryKey().isBlank();
        int count = (int) testCaseRepository.countByDialect_Id(pd.getId());

        return DialectInfoResponse.builder()
                .dialect(pd.getDialect())
                .isActive(pd.getIsActive())
                .hasSchema(hasSchema)
                .hasSolution(hasSolution)
                .testCasesCount(count)
                .build();
    }

    private TestCaseResponse toTestCaseResponse(TestCase tc) {
        return TestCaseResponse.builder()
                .id(tc.getId())
                .problemId(tc.getDialect().getProblem().getId())
                .dialect(tc.getDialect().getDialect())
                .isSample(tc.getIsSample())
                .orderIndex(tc.getOrderIndex())
                .expectedHash(tc.getExpectedHash())
                .seed(tc.getSeedDataKey() != null ? minioService.readText(tc.getSeedDataKey()) : null)
                .createdAt(tc.getCreatedAt())
                .build();
    }

    private Map<Long, List<TopicRefResponse>> getTopicSummaries(List<Long> problemIds) {
        if (problemIds.isEmpty()) return Map.of();
        return problemTopicRepository.findWithTopicsByProblemIds(problemIds).stream()
                .sorted(Comparator.comparing(pt -> pt.getTopic().getName(), String.CASE_INSENSITIVE_ORDER))
                .collect(Collectors.groupingBy(pt -> pt.getProblem().getId(), Collectors.mapping(
                        pt -> TopicRefResponse.builder().id(pt.getTopic().getId())
                                .name(pt.getTopic().getName()).build(), Collectors.toList())));
    }
}
