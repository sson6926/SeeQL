package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.submission.SubmissionRequest;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.judge.JudgeStorage;
import com.shawnix.seeql.judge.SubmissionRateLimiter;
import com.shawnix.seeql.repository.*;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.*;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class ContestProblemApiServiceTests {
    private ContestRepository contests;
    private ContestProblemRepository contestProblems;
    private ContestParticipantRepository participants;
    private ContestService contestService;
    private SubmissionRepository submissions;
    private SubmissionService submissionService;
    private final ContestClock contestClock = new ContestClock("Asia/Ho_Chi_Minh");
    private ProblemService problemService;
    private SubmissionResultCache resultCache;
    private EntityManager entityManager;
    private ProblemRepository problemRepository;
    private com.shawnix.seeql.repository.ProblemDialectRepository problemDialects;
    private TestCaseRepository testCases;
    private final UserPrincipal user = new UserPrincipal(7L, "user@example.com", "", List.of("USER"));

    @BeforeEach
    void setUp() {
        contests = mock(ContestRepository.class);
        contestProblems = mock(ContestProblemRepository.class);
        participants = mock(ContestParticipantRepository.class);
        problemService = mock(ProblemService.class);
        submissions = mock(SubmissionRepository.class);
        contestService = new ContestService(contests, participants, mock(UserRepository.class), contestProblems, problemService,
                submissions, mock(ContestProblemResultRepository.class), mock(MinioService.class));
        resultCache = mock(SubmissionResultCache.class);
        entityManager = mock(EntityManager.class);
        problemRepository = mock(ProblemRepository.class);
        testCases = mock(TestCaseRepository.class);
        submissionService = new SubmissionService(
                submissions, problemRepository,
                testCases, mock(MinioService.class),
                mock(JudgeStorage.class), mock(SubmissionRateLimiter.class), resultCache,
                mock(ObjectMapper.class), entityManager, contestProblems, participants,
                problemDialects = mock(com.shawnix.seeql.repository.ProblemDialectRepository.class),
                mock(org.springframework.context.ApplicationEventPublisher.class), contestClock);
    }

    @Test
    void listContestProblemsReturnsPublishedProblemsOrderedByRepository() {
        Contest contest = Contest.builder().id(1L).slug("spring-open").build();
        Problem problem = Problem.builder().id(20L).title("Select").slug("select").status(QuestionStatus.PUBLISHED)
                .questionType(QuestionType.QUERY).difficulty(Difficulty.EASY).build();
        when(contests.findBySlugAndDeletedAtIsNull("spring-open")).thenReturn(Optional.of(contest));
        when(contestProblems.findByContest_SlugAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNullOrderByLabelAsc("spring-open"))
                .thenReturn(List.of(ContestProblem.builder().label("A").problem(problem).point(100).build()));

        var response = contestService.getContestProblems("spring-open");

        assertThat(response).hasSize(1);
        assertThat(response.get(0).getLabel()).isEqualTo("A");
        assertThat(response.get(0).getProblemId()).isEqualTo(20L);
        assertThat(response.get(0).getPoint()).isEqualTo(100);
    }

    @Test
    void listContestProblemsReturnsNotFoundForUnknownContest() {
        when(contests.findBySlugAndDeletedAtIsNull("missing")).thenReturn(Optional.empty());
        assertThatThrownBy(() -> contestService.getContestProblems("missing"))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.CONTEST_NOT_FOUND);
        verifyNoInteractions(contestProblems);
    }

    @Test
    void contestProblemDetailDelegatesToProblemDetailService() {
        Problem problem = Problem.builder().id(20L).slug("select").status(QuestionStatus.PUBLISHED).build();
        ContestProblem contestProblem = ContestProblem.builder().contest(Contest.builder().id(1L).build()).problem(problem).build();
        ProblemDetailResponse detail = ProblemDetailResponse.builder().schema("CREATE TABLE t(id INT)").build();
        when(contests.findBySlugAndDeletedAtIsNull("spring-open")).thenReturn(Optional.of(Contest.builder().id(1L).build()));
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "a"))
                .thenReturn(Optional.of(contestProblem));
        when(problemService.toDetail(problem, null)).thenReturn(detail);

        assertThat(contestService.getContestProblem("spring-open", "a")).isSameAs(detail);
    }

    @Test
    void contestProblemDetailSupportsPrivateProblemAndDialectParam() {
        Problem problem = Problem.builder().id(20L).slug("secret").status(QuestionStatus.PUBLISHED)
                .visibility(ProblemVisibility.PRIVATE).build();
        ContestProblem contestProblem = ContestProblem.builder().contest(Contest.builder().id(1L).build()).problem(problem).build();
        ProblemDetailResponse detail = ProblemDetailResponse.builder().schema("CREATE TABLE t_mssql(id INT)")
                .currentDialect(SqlDialect.MSSQL).build();
        when(contests.findBySlugAndDeletedAtIsNull("spring-open")).thenReturn(Optional.of(Contest.builder().id(1L).build()));
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "b"))
                .thenReturn(Optional.of(contestProblem));
        when(problemService.toDetail(problem, SqlDialect.MSSQL)).thenReturn(detail);

        assertThat(contestService.getContestProblem("spring-open", "b", SqlDialect.MSSQL)).isSameAs(detail);
    }

    @Test
    void contestProblemDetailHidesUnpublishedProblem() {
        ContestProblem contestProblem = ContestProblem.builder()
                .problem(Problem.builder().slug("draft").status(QuestionStatus.DRAFT).build()).build();
        when(contests.findBySlugAndDeletedAtIsNull("spring-open")).thenReturn(Optional.of(Contest.builder().id(1L).build()));
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "A"))
                .thenReturn(Optional.of(contestProblem));
        assertThatThrownBy(() -> contestService.getContestProblem("spring-open", "A"))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.CONTEST_PROBLEM_NOT_FOUND);
        verifyNoInteractions(problemService);
    }

    @Test
    void contestSubmitRejectsContestThatIsNotOngoingBeforeCreatingSubmission() {
        ContestProblem cp = contestProblem(ContestStatus.UPCOMING, ParticipantStatus.REGISTERED);
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "A"))
                .thenReturn(Optional.of(cp));
        assertThatThrownBy(() -> submit("A", SubmissionKind.SUBMIT))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.CONTEST_NOT_ONGOING);
        verifyNoInteractions(participants);
        verify(submissions, never()).save(any());
    }

    @Test
    void contestSubmitRequiresRegisteredParticipant() {
        ContestProblem cp = contestProblem(ContestStatus.ONGOING, ParticipantStatus.REGISTERED);
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "A"))
                .thenReturn(Optional.of(cp));
        when(participants.findParticipant(1L, 7L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> submit("A", SubmissionKind.SUBMIT))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.NOT_REGISTERED_FOR_CONTEST);
        verify(submissions, never()).save(any());
    }

    @Test
    void contestSubmitRejectsDisqualifiedParticipant() {
        ContestProblem cp = contestProblem(ContestStatus.ONGOING, ParticipantStatus.DISQUALIFIED);
        when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "A"))
                .thenReturn(Optional.of(cp));
        when(participants.findParticipant(1L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().status(ParticipantStatus.DISQUALIFIED).build()));
        assertThatThrownBy(() -> submit("A", SubmissionKind.SUBMIT))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.NOT_REGISTERED_FOR_CONTEST);
        verify(submissions, never()).save(any());
    }

    @Test
    void contestSubmitAndRunValidateThenInvokeJudgingPipelineWithTheirKind() {
        for (SubmissionKind kind : List.of(SubmissionKind.SUBMIT, SubmissionKind.RUN)) {
            ContestProblem cp = contestProblem(ContestStatus.ONGOING, ParticipantStatus.REGISTERED);
            Submission submission = Submission.builder().id(kind == SubmissionKind.SUBMIT ? 51L : 52L)
                    .user(User.builder().id(7L).build())
                    .problem(cp.getProblem()).kind(kind).dialect(SqlDialect.MYSQL)
                    .status(SubmissionStatus.PENDING).totalCount(1).build();
            when(contestProblems.findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull("spring-open", "A"))
                    .thenReturn(Optional.of(cp));
            when(participants.findParticipant(1L, 7L)).thenReturn(Optional.of(
                    ContestParticipant.builder().status(ParticipantStatus.REGISTERED).build()));
            User activeUser = User.builder().id(7L).build();
            when(entityManager.find(eq(User.class), eq(7L), eq(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)))
                    .thenReturn(activeUser);
            when(problemRepository.findActiveByIdForUpdate(2L)).thenReturn(Optional.of(cp.getProblem()));
            com.shawnix.seeql.entity.ProblemDialect pd = com.shawnix.seeql.entity.ProblemDialect.builder().id(10L).problem(cp.getProblem()).dialect(SqlDialect.MYSQL).schemaContentKey("schema.sql").solutionQueryKey("solution.sql").isActive(true).build();
            when(problemDialects.findByProblem_IdAndDialectAndIsActiveTrue(2L, SqlDialect.MYSQL)).thenReturn(Optional.of(pd));
            when(testCases.findByDialect_IdOrderByOrderIndexAscIdAsc(10L)).thenReturn(List.of(TestCase.builder().id(1L).dialect(pd).isSample(true).seedDataKey("seed.sql").build()));
            when(submissions.save(any(Submission.class))).thenAnswer(invocation -> {
                Submission saved = invocation.getArgument(0);
                saved.setId(kind == SubmissionKind.SUBMIT ? 51L : 52L);
                return saved;
            });
            TransactionSynchronizationManager.initSynchronization();
            SubmissionResponse res;
            try {
                res = submissionService.createContestSubmission("spring-open", "A", kind,
                        new SubmissionRequest("select 1", SqlDialect.MYSQL), user, "127.0.0.1");
            } finally {
                TransactionSynchronizationManager.clearSynchronization();
            }
            assertThat(res.contestProblemId()).isEqualTo(cp.getId());
        }
        verify(resultCache, times(2)).putAfterCommit(any(SubmissionResponse.class));
        verify(submissions, times(2)).save(argThat(s -> s.getContestProblem() != null));
    }

    private ContestProblem contestProblem(ContestStatus status, ParticipantStatus participantStatus) {
        LocalDateTime now = contestClock.now();
        LocalDateTime start = status == ContestStatus.UPCOMING ? now.plusHours(1) : now.minusHours(1);
        Contest contest = Contest.builder().id(1L).slug("spring-open").status(status)
                .startTime(start).endTime(start.plusHours(2)).build();
        Problem problem = Problem.builder().id(2L).status(QuestionStatus.PUBLISHED).questionType(QuestionType.QUERY)
                .timeLimit(1000L).build();
        return ContestProblem.builder().id(3L).contest(contest).problem(problem).label("A").build();
    }


    private void submit(String label, SubmissionKind kind) {
        submissionService.createContestSubmission("spring-open", label, kind,
                new SubmissionRequest("select 1", SqlDialect.MYSQL), user, "127.0.0.1");
    }
}
