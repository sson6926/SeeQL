package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveProblemFullRequest;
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
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class AdminProblemService {

    private static final long MAX_PUBLISH_TIME_LIMIT_MS = 30_000L;
    private static final long MAX_PUBLISH_TEST_CASES = 100L;
    private static final Pattern STRICT_SLUG_PATTERN = Pattern.compile("^[a-z0-9]+(?:-[a-z0-9]+)*$");

    private final ProblemRepository problemRepository;
    private final ProblemDialectRepository problemDialectRepository;
    private final TestCaseRepository testCaseRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;
    private final ContestProblemRepository contestProblemRepository;
    private final MinioService minioService;

    @Transactional
    public AdminProblemDetailResponse createProblem(CreateProblemRequest request, Long adminId) {
        String requestedSlug = ProblemSlug.normalize(request.getSlug());
        if (request.getSlug() != null && !request.getSlug().isBlank()
                && (requestedSlug.isEmpty() || requestedSlug.length() > 300)) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        User createdBy = userRepository.findByIdAndDeletedAtIsNull(adminId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Problem problem = Problem.builder()
                .title(request.getTitle())
                .slug("__pending__" + UUID.randomUUID())
                .questionType(request.getQuestionType())
                .difficulty(request.getDifficulty())
                .status(request.getStatus())
                .visibility(request.getVisibility() != null ? request.getVisibility() : ProblemVisibility.PUBLIC)
                .timeLimit(request.getTimeLimit())
                .createdBy(createdBy)
                .build();

        Problem savedProblem = problemRepository.save(problem);
        String slug = requestedSlug.isEmpty()
                ? ProblemSlug.fromTitle(request.getTitle(), savedProblem.getId()) : requestedSlug;
        if (problemRepository.existsBySlugAndDeletedAtIsNull(slug)) {
            throw new AppException(ErrorCode.SLUG_CONFLICT);
        }
        savedProblem.setSlug(slug);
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
        if (topicId != null && !topicRepository.existsById(topicId)) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }

        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Page<Problem> page = problemRepository.searchAdmin(topicId, difficulty, status, visibility, normalizedKeyword, pageable);

        List<Long> problemIds = page.getContent().stream().map(Problem::getId).toList();
        Map<Long, List<TopicRefResponse>> topicsMap = getTopicSummaries(problemIds);

        return PaginationResponse.from(page, problem -> toSummaryResponse(problem, topicsMap.getOrDefault(problem.getId(), List.of())));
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
        return getProblems(topicId, difficulty, status, visibility, keyword, pageable);
    }

    @Transactional
    public AdminProblemDetailResponse createProblemFull(SaveProblemFullRequest request, Long adminId) {
        String slug = validateFullSlug(request.getSlug(), null);
        User createdBy = userRepository.findByIdAndDeletedAtIsNull(adminId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Set<Long> topicIds = request.getTopicIds() == null ? Set.of() : request.getTopicIds();
        validateTopicsExist(topicIds);

        List<SaveProblemFullRequest.DialectFullItem> dialectItems = deduplicateDialects(request.getDialects());
        if (request.getStatus() == QuestionStatus.PUBLISHED) {
            validateFullRequestForPublish(request, dialectItems);
        }

        Problem problem = Problem.builder()
                .title(request.getTitle().trim())
                .slug(slug)
                .questionType(request.getQuestionType())
                .difficulty(request.getDifficulty())
                .status(request.getStatus())
                .visibility(request.getVisibility() != null ? request.getVisibility() : ProblemVisibility.PUBLIC)
                .timeLimit(request.getTimeLimit())
                .createdBy(createdBy)
                .build();

        Problem savedProblem = problemRepository.save(problem);
        replaceTopics(savedProblem, topicIds);

        String contentKey = "problems/" + savedProblem.getId() + "/content.txt";
        minioService.saveText(request.getContent(), contentKey);
        savedProblem.setContentKey(contentKey);

        syncFullDialects(savedProblem, dialectItems);

        return toDetailResponse(savedProblem, true);
    }

    @Transactional
    public AdminProblemDetailResponse updateProblemFull(
            Long problemId,
            SaveProblemFullRequest request,
            UserPrincipal authenticatedUser
    ) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);

        String slug = validateFullSlug(request.getSlug(), problemId);
        Set<Long> topicIds = request.getTopicIds() == null ? Set.of() : request.getTopicIds();
        validateTopicsExist(topicIds);

        List<SaveProblemFullRequest.DialectFullItem> dialectItems = deduplicateDialects(request.getDialects());
        if (request.getStatus() == QuestionStatus.PUBLISHED) {
            validateFullRequestForPublish(request, dialectItems);
        }

        problem.setTitle(request.getTitle().trim());
        problem.setSlug(slug);
        problem.setQuestionType(request.getQuestionType());
        problem.setDifficulty(request.getDifficulty());
        problem.setStatus(request.getStatus());
        problem.setVisibility(request.getVisibility() != null ? request.getVisibility() : ProblemVisibility.PUBLIC);
        problem.setTimeLimit(request.getTimeLimit());

        replaceTopics(problem, topicIds);

        String contentKey = problem.getContentKey() == null
                ? "problems/" + problemId + "/content.txt" : problem.getContentKey();
        minioService.saveText(request.getContent(), contentKey);
        problem.setContentKey(contentKey);

        syncFullDialects(problem, dialectItems);

        return toDetailResponse(problem, true);
    }

    @Transactional
    public AdminProblemDetailResponse updateProblemFull(Long problemId, SaveProblemFullRequest request) {
        return updateProblemFull(problemId, request, null);
    }

    public AdminProblemDetailResponse getProblemById(Long problemId) {
        return getProblemById(problemId, false);
    }

    public AdminProblemDetailResponse getProblemById(Long problemId, boolean includeDetails) {
        Problem problem = getActiveProblem(problemId);
        return toDetailResponse(problem, includeDetails);
    }

    public AdminProblemDetailResponse getProblemBySlug(String slug) {
        return getProblemBySlug(slug, false);
    }

    public AdminProblemDetailResponse getProblemBySlug(String slug, boolean includeDetails) {
        Problem problem = problemRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toDetailResponse(problem, includeDetails);
    }

    @Transactional
    public AdminProblemDetailResponse updateProblem(Long problemId, UpdateProblemRequest request, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);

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

        return toDetailResponse(problem);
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

        pd.setIsActive(request.getIsActive());
        problemDialectRepository.save(pd);
        return toDialectInfo(pd);
    }

    @Transactional
    public void deleteDialect(Long problemId, SqlDialect dialect, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = problemDialectRepository.findByProblem_IdAndDialect(problemId, dialect)
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));
        problemDialectRepository.delete(pd);
    }

    @Transactional
    public String saveSchema(Long problemId, SqlDialect dialect, String schemaContent, UserPrincipal authenticatedUser) {
        Problem problem = lockProblem(problemId);
        checkProblemOwnerOrAdmin(problem, authenticatedUser);
        ProblemDialect pd = getOrCreateDialect(problem, dialect);

        String key = schemaKey(problemId, dialect);
        minioService.saveText(schemaContent, key);
        pd.setSchemaContentKey(key);
        problemDialectRepository.save(pd);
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
        problemDialectRepository.save(pd);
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
        problemDialectRepository.save(pd);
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
        testCaseRepository.delete(testCase);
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

    private String validateFullSlug(String rawSlug, Long excludeProblemId) {
        String slug = rawSlug == null ? "" : rawSlug.trim();
        if (slug.isEmpty() || slug.length() > 300 || !STRICT_SLUG_PATTERN.matcher(slug).matches()) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        boolean exists = excludeProblemId == null
                ? problemRepository.existsBySlugAndDeletedAtIsNull(slug)
                : problemRepository.existsBySlugAndIdNotAndDeletedAtIsNull(slug, excludeProblemId);
        if (exists) {
            throw new AppException(ErrorCode.SLUG_CONFLICT);
        }
        return slug;
    }

    private void validateTopicsExist(Set<Long> topicIds) {
        if (topicIds.isEmpty()) {
            return;
        }
        if (topicRepository.findAllById(topicIds).size() != topicIds.size()) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }
    }

    private List<SaveProblemFullRequest.DialectFullItem> deduplicateDialects(
            List<SaveProblemFullRequest.DialectFullItem> items
    ) {
        if (items == null || items.isEmpty()) {
            return List.of();
        }
        Map<SqlDialect, SaveProblemFullRequest.DialectFullItem> byDialect = new LinkedHashMap<>();
        for (SaveProblemFullRequest.DialectFullItem item : items) {
            if (item != null && item.getDialect() != null) {
                byDialect.put(item.getDialect(), item);
            }
        }
        return new ArrayList<>(byDialect.values());
    }

    private void validateFullRequestForPublish(
            SaveProblemFullRequest request,
            List<SaveProblemFullRequest.DialectFullItem> dialectItems
    ) {
        if (request.getContent() == null || request.getContent().isBlank()) {
            throw new AppException(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, "Problem content must not be empty");
        }
        if (request.getTimeLimit() == null || request.getTimeLimit() <= 0 || request.getTimeLimit() > MAX_PUBLISH_TIME_LIMIT_MS) {
            throw new AppException(
                    ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH,
                    "Problem time limit must be between 1 and " + MAX_PUBLISH_TIME_LIMIT_MS + " ms"
            );
        }
        if (dialectItems.isEmpty()) {
            throw new AppException(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, "Problem must have at least one active SQL dialect");
        }
        for (SaveProblemFullRequest.DialectFullItem item : dialectItems) {
            if (item.getSchema() == null || item.getSchema().isBlank()) {
                throw new AppException(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, "Dialect " + item.getDialect() + " is missing schema");
            }
            if (item.getSolution() == null || item.getSolution().isBlank()) {
                throw new AppException(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, "Dialect " + item.getDialect() + " is missing solution");
            }
            long validTestCaseCount = item.getTestCases() == null
                    ? 0
                    : item.getTestCases().stream()
                    .filter(tc -> tc != null && tc.getSeed() != null && !tc.getSeed().isBlank())
                    .count();
            if (validTestCaseCount < 1 || validTestCaseCount > MAX_PUBLISH_TEST_CASES) {
                throw new AppException(
                        ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH,
                        "Dialect " + item.getDialect() + " must have between 1 and " + MAX_PUBLISH_TEST_CASES + " test cases"
                );
            }
        }
    }

    private void syncFullDialects(Problem problem, List<SaveProblemFullRequest.DialectFullItem> dialectItems) {
        Long problemId = problem.getId();
        List<ProblemDialect> existingDialects = problemDialectRepository.findByProblem_Id(problemId);
        Map<SqlDialect, ProblemDialect> existingMap = existingDialects.stream()
                .collect(Collectors.toMap(ProblemDialect::getDialect, Function.identity(), (a, b) -> a));

        Set<SqlDialect> activeDialects = new HashSet<>();

        for (SaveProblemFullRequest.DialectFullItem item : dialectItems) {
            SqlDialect dialect = item.getDialect();
            activeDialects.add(dialect);

            String schema = item.getSchema() != null ? item.getSchema().trim() : "";
            String solution = item.getSolution() != null ? item.getSolution().trim() : "";
            List<SaveProblemFullRequest.TestCaseFullItem> validCases = item.getTestCases() == null
                    ? List.of()
                    : item.getTestCases().stream()
                    .filter(tc -> tc != null && tc.getSeed() != null && !tc.getSeed().isBlank())
                    .toList();

            ProblemDialect pd = existingMap.get(dialect);
            if (pd == null && schema.isEmpty() && solution.isEmpty() && validCases.isEmpty()) {
                continue;
            }
            if (pd == null) {
                pd = getOrCreateDialect(problem, dialect);
                existingMap.put(dialect, pd);
            }

            if (!schema.isEmpty()) {
                String key = schemaKey(problemId, dialect);
                minioService.saveText(schema, key);
                pd.setSchemaContentKey(key);
            }
            if (!solution.isEmpty()) {
                String key = solutionKey(problemId, dialect);
                minioService.saveText(solution, key);
                pd.setSolutionQueryKey(key);
            }
            pd.setIsActive(true);
            problemDialectRepository.save(pd);

            syncDialectTestCases(problemId, pd, validCases);
        }

        for (Map.Entry<SqlDialect, ProblemDialect> entry : existingMap.entrySet()) {
            if (!activeDialects.contains(entry.getKey()) && Boolean.TRUE.equals(entry.getValue().getIsActive())) {
                entry.getValue().setIsActive(false);
                problemDialectRepository.save(entry.getValue());
            }
        }
    }

    private void syncDialectTestCases(
            Long problemId,
            ProblemDialect pd,
            List<SaveProblemFullRequest.TestCaseFullItem> validCases
    ) {
        SqlDialect dialect = pd.getDialect();
        List<TestCase> existingCases = testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(pd.getId());
        Map<Long, TestCase> existingCaseMap = existingCases.stream()
                .collect(Collectors.toMap(TestCase::getId, Function.identity()));
        Set<Long> keptIds = new HashSet<>();

        int orderIdx = 0;
        for (SaveProblemFullRequest.TestCaseFullItem item : validCases) {
            String trimmedSeed = item.getSeed().trim();
            boolean isSample = item.getIsSample() != null ? item.getIsSample() : true;
            int effectiveOrder = item.getOrderIndex() != null ? item.getOrderIndex() : orderIdx;

            TestCase tc;
            if (item.getId() != null && existingCaseMap.containsKey(item.getId())) {
                tc = existingCaseMap.get(item.getId());
                tc.setIsSample(isSample);
                tc.setOrderIndex(effectiveOrder);
                String key = testCaseKey(problemId, dialect, tc.getId());
                minioService.saveText(trimmedSeed, key);
                tc.setSeedDataKey(key);
            } else {
                tc = TestCase.builder()
                        .dialect(pd)
                        .isSample(isSample)
                        .orderIndex(effectiveOrder)
                        .build();
                tc = testCaseRepository.save(tc);
                String key = testCaseKey(problemId, dialect, tc.getId());
                minioService.saveText(trimmedSeed, key);
                tc.setSeedDataKey(key);
            }

            keptIds.add(tc.getId());
            orderIdx++;
        }

        List<TestCase> toDelete = existingCases.stream()
                .filter(tc -> !keptIds.contains(tc.getId()))
                .toList();
        if (!toDelete.isEmpty()) {
            testCaseRepository.deleteAll(toDelete);
        }
    }

    private void checkProblemOwnerOrAdmin(Problem problem, UserPrincipal authenticatedUser) {
        if (authenticatedUser == null) {
            return;
        }
        boolean isTeacher = authenticatedUser.roles() != null && authenticatedUser.roles().stream()
                .anyMatch(r -> r.equalsIgnoreCase("TEACHER"))
                && authenticatedUser.roles().stream().noneMatch(r -> r.equalsIgnoreCase("ADMIN"));
        if (isTeacher) {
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
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/schema.sql";
    }

    private String solutionKey(Long problemId, SqlDialect dialect) {
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/solution.sql";
    }

    private String testCaseKey(Long problemId, SqlDialect dialect, Long testCaseId) {
        return "problems/" + problemId + "/dialects/" + dialect.name().toLowerCase() + "/testcases/" + testCaseId + "/seed.txt";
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
        return toDetailResponse(problem, false);
    }

    private AdminProblemDetailResponse toDetailResponse(Problem problem, boolean includeDetails) {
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
                .dialects(loadDialectInfos(problem.getId(), includeDetails))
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
        return loadDialectInfos(problemId, false);
    }

    private List<DialectInfoResponse> loadDialectInfos(Long problemId, boolean includeDetails) {
        return problemDialectRepository.findByProblem_Id(problemId).stream()
                .map(pd -> toDialectInfo(pd, includeDetails))
                .toList();
    }

    private DialectInfoResponse toDialectInfo(ProblemDialect pd) {
        return toDialectInfo(pd, false);
    }

    private DialectInfoResponse toDialectInfo(ProblemDialect pd, boolean includeDetails) {
        boolean hasSchema = pd.getSchemaContentKey() != null && !pd.getSchemaContentKey().isBlank();
        boolean hasSolution = pd.getSolutionQueryKey() != null && !pd.getSolutionQueryKey().isBlank();

        DialectInfoResponse.DialectInfoResponseBuilder builder = DialectInfoResponse.builder()
                .dialect(pd.getDialect())
                .isActive(pd.getIsActive())
                .hasSchema(hasSchema)
                .hasSolution(hasSolution);

        if (includeDetails) {
            List<TestCaseResponse> testCases = testCaseRepository
                    .findByDialect_IdOrderByOrderIndexAscIdAsc(pd.getId()).stream()
                    .map(this::toTestCaseResponse)
                    .toList();
            builder.testCasesCount(testCases.size())
                    .schemaContent(hasSchema ? minioService.readText(pd.getSchemaContentKey()) : "")
                    .solutionSql(hasSolution ? minioService.readText(pd.getSolutionQueryKey()) : "")
                    .testCases(testCases);
        } else {
            builder.testCasesCount((int) testCaseRepository.countByDialect_Id(pd.getId()));
        }

        return builder.build();
    }

    private TestCaseResponse toTestCaseResponse(TestCase tc) {
        return TestCaseResponse.builder()
                .id(tc.getId())
                .problemId(tc.getDialect().getProblem().getId())
                .dialect(tc.getDialect().getDialect())
                .isSample(tc.getIsSample())
                .orderIndex(tc.getOrderIndex())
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
