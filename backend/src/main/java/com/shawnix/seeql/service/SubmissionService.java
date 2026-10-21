package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.submission.SubmissionRequest;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.JudgeOutbox;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Schema;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.judge.JudgeMessages;
import com.shawnix.seeql.judge.JudgeStorage;
import com.shawnix.seeql.judge.SubmissionRateLimiter;
import com.shawnix.seeql.repository.JudgeOutboxRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.repository.ProblemDialectRepository;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.security.UserPrincipal;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class SubmissionService {
    private static final int MAX_TIME_LIMIT_MS = 30_000;
    private static final int MAX_TEST_CASES = 100;
    private static final int MAX_PAGE_SIZE = 100;
    private static final Set<String> SORTABLE_PROPERTIES = Set.of(
            "id", "submittedAt", "finishedAt", "executionTimeMs", "status", "verdict", "dialect"
    );

    private final SubmissionRepository submissionRepository;
    private final JudgeOutboxRepository judgeOutboxRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final MinioService minioService;
    private final JudgeStorage judgeStorage;
    private final SubmissionRateLimiter submissionRateLimiter;
    private final SubmissionResultCache submissionResultCache;
    private final ObjectMapper objectMapper;
    private final EntityManager entityManager;
    private final ContestProblemRepository contestProblemRepository;
    private final ContestParticipantRepository contestParticipantRepository;
    private final ProblemDialectRepository problemDialectRepository;
    private final com.shawnix.seeql.repository.SchemaRepository schemaRepository;

    @Transactional
    public SubmissionResponse create(
            Long problemId,
            SubmissionKind submissionKind,
            SubmissionRequest submissionRequest,
            UserPrincipal authenticatedUser,
            String clientIp
    ) {
        User user = findActiveUserForUpdate(authenticatedUser.id());
        submissionRateLimiter.enforceRateLimit(user.getId());

        Problem problem = findProblemForUpdate(problemId);
        validateProblemForJudging(problem);

        ProblemDialect problemDialect = problemDialectRepository
                .findByProblem_IdAndDialectAndIsActiveTrue(problemId, submissionRequest.dialect())
                .orElse(null);

        String schemaKey = null;
        String solutionKey = null;
        List<TestCase> selectedTests = List.of();

        if (problemDialect != null) {
            schemaKey = problemDialect.getSchemaContentKey();
            solutionKey = problemDialect.getSolutionQueryKey();
            selectedTests = testCaseRepository
                    .findByDialect_IdOrderByOrderIndexAscIdAsc(problemDialect.getId()).stream()
                    .filter(test -> submissionKind == SubmissionKind.SUBMIT || Boolean.TRUE.equals(test.getIsSample()))
                    .toList();
        }

        if (submissionRequest.dialect() == SqlDialect.MYSQL) {
            if (schemaKey == null || schemaKey.isBlank()) {
                schemaKey = schemaRepository.findByProblem_Id(problemId)
                        .map(Schema::getSchemaContentKey)
                        .orElse(null);
            }
            if (solutionKey == null || solutionKey.isBlank()) {
                solutionKey = problem.getSolutionQueryKey();
            }
            if (selectedTests.isEmpty()) {
                selectedTests = testCaseRepository.findByProblem_Id(problemId).stream()
                        .filter(test -> submissionKind == SubmissionKind.SUBMIT || Boolean.TRUE.equals(test.getIsSample()))
                        .sorted(Comparator.comparing(TestCase::getId))
                        .toList();
            }
        }

        if (schemaKey == null || schemaKey.isBlank()) {
            throw new AppException(ErrorCode.PROBLEM_SCHEMA_MISSING);
        }
        validateJudgingConfiguration(problem, solutionKey, selectedTests);

        String submissionObjectPrefix = createObjectPrefix(submissionKind);
        registerObjectCleanupAfterRollback(submissionObjectPrefix);

        List<JudgeMessages.TestCase> testSnapshots = snapshotJudgingAssets(
                submissionRequest.sql(),
                schemaKey,
                solutionKey,
                selectedTests,
                submissionObjectPrefix
        );
        Submission submission = saveSubmission(
                user,
                problem,
                submissionKind,
                submissionRequest,
                clientIp,
                submissionObjectPrefix,
                selectedTests.size()
        );
        saveOutboxEvent(
                submission,
                problem,
                submissionKind,
                submissionRequest,
                testSnapshots,
                submissionObjectPrefix
        );
        SubmissionResponse response = SubmissionResponse.from(submission, null);
        submissionResultCache.putAfterCommit(response);
        return response;
    }

    @Transactional
    public SubmissionResponse createContestSubmission(
            String contestSlug,
            String label,
            SubmissionKind kind,
            SubmissionRequest request,
            UserPrincipal authenticatedUser,
            String clientIp
    ) {
        ContestProblem contestProblem = contestProblemRepository
                .findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull(contestSlug, label)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));
        Contest contest = contestProblem.getContest();
        if (contest.getStatus() != ContestStatus.ONGOING) {
            throw new AppException(ErrorCode.CONTEST_NOT_ONGOING);
        }
        var participant = contestParticipantRepository.findParticipant(contest.getId(), authenticatedUser.id())
                .orElseThrow(() -> new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST));
        if (participant.getStatus() == ParticipantStatus.DISQUALIFIED) {
            throw new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST);
        }

        SubmissionResponse response = create(contestProblem.getProblem().getId(), kind, request, authenticatedUser, clientIp);
        Submission submission = submissionRepository.findById(response.id())
                .orElseThrow(() -> new AppException(ErrorCode.SUBMISSION_NOT_FOUND));
        submission.setContestProblem(contestProblem);
        submissionResultCache.evictAfterCommit(response.id());
        return SubmissionResponse.from(submission, null);
    }

    @Transactional(readOnly = true)
    public SubmissionResponse get(Long submissionId, SubmissionKind submissionKind, UserPrincipal authenticatedUser) {
        SubmissionResponse cached = submissionResultCache.get(submissionId);
        if (cached != null) {
            if (cached.kind() != submissionKind) {
                throw new AppException(ErrorCode.SUBMISSION_NOT_FOUND);
            }
            if (!cached.userId().equals(authenticatedUser.id())
                    && !authenticatedUser.roles().contains("ADMIN")) {
                throw new AppException(ErrorCode.SUBMISSION_NOT_FOUND);
            }
            return cached;
        }

        Submission submission = submissionRepository.findById(submissionId)
                .filter(item -> item.getKind() == submissionKind)
                .orElseThrow(() -> new AppException(ErrorCode.SUBMISSION_NOT_FOUND));

        if (!submission.getUser().getId().equals(authenticatedUser.id())
                && !authenticatedUser.roles().contains("ADMIN")) {
            throw new AppException(ErrorCode.SUBMISSION_NOT_FOUND);
        }

        SubmissionResponse response = SubmissionResponse.from(submission, null);
        submissionResultCache.put(response);
        return response;
    }

    @Transactional(readOnly = true)
    public PaginationResponse<SubmissionResponse> history(
            SubmissionKind submissionKind,
            UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        validatePageable(pageable);
        var submissionPage = submissionRepository.findByUser_IdAndKind(
                authenticatedUser.id(),
                submissionKind,
                pageable
        );

        return PaginationResponse.from(submissionPage, submission -> SubmissionResponse.from(submission, null));
    }

    private User findActiveUserForUpdate(Long userId) {
        User user = entityManager.find(User.class, userId, LockModeType.PESSIMISTIC_WRITE);
        if (user == null || user.getDeletedAt() != null) {
            throw new AppException(ErrorCode.USER_UNAVAILABLE);
        }

        return user;
    }

    private Problem findProblemForUpdate(Long problemId) {
        return problemRepository.findActiveByIdForUpdate(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private void validateProblemForJudging(Problem problem) {
        if (problem.getStatus() != QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.PROBLEM_NOT_PUBLISHED);
        }
        if (problem.getQuestionType() != QuestionType.QUERY) {
            throw new AppException(ErrorCode.UNSUPPORTED_JUDGING_QUESTION_TYPE);
        }
        if (problem.getTimeLimit() > MAX_TIME_LIMIT_MS) {
            throw new AppException(ErrorCode.INVALID_JUDGING_TIME_LIMIT);
        }
    }

    private void validateJudgingConfiguration(Problem problem, String solutionKey, List<TestCase> selectedTests) {
        if (selectedTests.isEmpty()
                || selectedTests.size() > MAX_TEST_CASES
                || solutionKey == null) {
            throw new AppException(ErrorCode.INVALID_JUDGING_CONFIGURATION);
        }
    }

    private String createObjectPrefix(SubmissionKind submissionKind) {
        String submissionType = submissionKind == SubmissionKind.RUN ? "runs" : "submissions";
        return "judge/" + submissionType + "/" + UUID.randomUUID() + "/";
    }

    private void registerObjectCleanupAfterRollback(String submissionObjectPrefix) {
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCompletion(int status) {
                if (status != STATUS_ROLLED_BACK) {
                    return;
                }

                try {
                    judgeStorage.deleteObjectsByPrefix(submissionObjectPrefix);
                } catch (Exception exception) {
                    log.warn("Deferred orphan cleanup for {}", submissionObjectPrefix, exception);
                }
            }
        });
    }

    private List<JudgeMessages.TestCase> snapshotJudgingAssets(
            String submittedSql,
            String schemaKey,
            String solutionKey,
            List<TestCase> selectedTests,
            String submissionObjectPrefix
    ) {
        minioService.saveText(submittedSql, submissionObjectPrefix + "query.sql");
        // The problem lock serializes this snapshot with schema, test, and solution updates.
        judgeStorage.copyObject(schemaKey, submissionObjectPrefix + "schema.sql");
        judgeStorage.copyObject(solutionKey, submissionObjectPrefix + "solution.sql");

        List<JudgeMessages.TestCase> testSnapshots = new ArrayList<>();
        for (TestCase testCase : selectedTests) {
            String seedDataSnapshotKey = snapshotSeedData(testCase, submissionObjectPrefix);
            testSnapshots.add(new JudgeMessages.TestCase(testCase.getId(), seedDataSnapshotKey));
        }

        return testSnapshots;
    }

    private String snapshotSeedData(TestCase testCase, String submissionObjectPrefix) {
        if (testCase.getSeedDataKey() == null) {
            return null;
        }

        String seedDataSnapshotKey = submissionObjectPrefix + "tests/" + testCase.getId() + ".sql";
        judgeStorage.copyObject(testCase.getSeedDataKey(), seedDataSnapshotKey);

        return seedDataSnapshotKey;
    }

    private Submission saveSubmission(
            User user,
            Problem problem,
            SubmissionKind submissionKind,
            SubmissionRequest submissionRequest,
            String clientIp,
            String submissionObjectPrefix,
            int totalTests
    ) {
        return submissionRepository.save(Submission.builder()
                .user(user)
                .problem(problem)
                .kind(submissionKind)
                .sqlQueryKey(submissionObjectPrefix + "query.sql")
                .dialect(submissionRequest.dialect())
                .status(SubmissionStatus.PENDING)
                .totalCount(totalTests)
                .ipAddress(clientIp)
                .build());
    }

    private void saveOutboxEvent(
            Submission submission,
            Problem problem,
            SubmissionKind submissionKind,
            SubmissionRequest submissionRequest,
            List<JudgeMessages.TestCase> testSnapshots,
            String submissionObjectPrefix
    ) {
        JudgeMessages.Job judgeJob = new JudgeMessages.Job(
                submission.getId(),
                submissionKind,
                submissionRequest.dialect(),
                problem.getQuestionType(),
                submission.getSqlQueryKey(),
                submissionObjectPrefix + "schema.sql",
                submissionObjectPrefix + "solution.sql",
                testSnapshots,
                problem.getTimeLimit()
        );
        LocalDateTime currentTime = LocalDateTime.now(ZoneOffset.UTC);
        String kind = submissionKind == SubmissionKind.RUN ? "run" : "submit";
        String dialectSuffix = submissionRequest.dialect().name().toLowerCase();
        String routingKey = kind + "." + dialectSuffix;

        judgeOutboxRepository.save(JudgeOutbox.builder()
                .submission(submission)
                .routingKey(routingKey)
                .payloadJson(objectMapper.writeValueAsString(judgeJob))
                .createdAt(currentTime)
                .nextAttemptAt(currentTime)
                .build());
    }

    private void validatePageable(Pageable pageable) {
        if (pageable.isUnpaged() || pageable.getPageSize() > MAX_PAGE_SIZE) {
            throw new AppException(ErrorCode.INVALID_SUBMISSION_PAGE);
        }

        for (Sort.Order order : pageable.getSort()) {
            if (!SORTABLE_PROPERTIES.contains(order.getProperty())) {
                throw new AppException(ErrorCode.INVALID_SUBMISSION_SORT);
            }
        }
    }
}
