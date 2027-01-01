package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.problem.AddTestCaseRequest;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.request.problem.admin.SaveJudgingConfigurationRequest;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.entity.TestCase;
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
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.repository.TopicRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.service.AdminProblemService;
import com.shawnix.seeql.service.MinioService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdminProblemPublishWorkflowTests {

    @Mock ProblemRepository problemRepository;
    @Mock ProblemDialectRepository problemDialectRepository;
    @Mock TestCaseRepository testCaseRepository;
    @Mock UserRepository userRepository;
    @Mock TopicRepository topicRepository;
    @Mock ProblemTopicRepository problemTopicRepository;
    @Mock ContestProblemRepository contestProblemRepository;
    @Mock MinioService minioService;
    @Mock ExpectedOutputPreparation expectedOutputs;

    AdminProblemService service;
    User author;

    @BeforeEach
    void setUp() {
        service = new AdminProblemService(
                problemRepository,
                problemDialectRepository,
                testCaseRepository,
                userRepository,
                topicRepository,
                problemTopicRepository,
                contestProblemRepository,
                minioService,
                expectedOutputs
        );
        author = User.builder().id(1L).name("Admin").email("admin@seeql.local").build();
        lenient().when(problemTopicRepository.findWithTopicsByProblemIds(anyList())).thenReturn(List.of());
        lenient().when(minioService.readText(anyString())).thenReturn("content");
        lenient().when(problemDialectRepository.findByProblem_Id(any())).thenReturn(List.of());
    }

    @Test
    void createProblemRejectsPublishedAndSavesDraftOnly() {
        when(userRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(author));
        when(problemRepository.existsBySlug("two-sum")).thenReturn(false);

        var publishedReq = baseCreateRequest();
        publishedReq.setStatus(QuestionStatus.PUBLISHED);
        assertThatThrownBy(() -> service.createProblem(publishedReq, 1L))
                .isInstanceOfSatisfying(AppException.class,
                        ex -> assertThat(ex.getErrorCode()).isEqualTo(ErrorCode.PROBLEM_CREATE_MUST_BE_DRAFT));

        var draftReq = baseCreateRequest();
        draftReq.setStatus(null);
        when(problemRepository.saveAndFlush(any(Problem.class))).thenAnswer(inv -> {
            Problem p = inv.getArgument(0);
            p.setId(42L);
            return p;
        });

        var created = service.createProblem(draftReq, 1L);
        assertThat(created.getStatus()).isEqualTo(QuestionStatus.DRAFT);
        verify(expectedOutputs, never()).refresh(any(), anyList());
    }

    @Test
    void savingJudgingConfigurationClearsHashesDemotesPublishedToDraftAndDoesNotInvokeWorker() {
        Problem problem = sampleProblem(10L, QuestionStatus.PUBLISHED);
        ProblemDialect mysql = sampleDialect(100L, problem, SqlDialect.MYSQL);
        TestCase tc = sampleTestCase(1000L, mysql, true, "a".repeat(64), "expected/1000.json");

        when(problemRepository.findActiveByIdForUpdate(10L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndDialect(10L, SqlDialect.MYSQL))
                .thenReturn(Optional.of(mysql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(100L)).thenReturn(List.of(tc));

        service.saveJudgingConfiguration(10L, SqlDialect.MYSQL,
                new SaveJudgingConfigurationRequest("CREATE TABLE t(id INT);", "SELECT 1;", null), null);

        assertThat(problem.getStatus()).isEqualTo(QuestionStatus.DRAFT);
        assertThat(tc.getExpectedHash()).isNull();
        assertThat(tc.getExpectedOutputKey()).isNull();
        verify(expectedOutputs, never()).refresh(any(), anyList());
    }

    @Test
    void addingTestCaseDoesNotInvokeWorkerAndDemotesPublishedProblem() {
        Problem problem = sampleProblem(11L, QuestionStatus.PUBLISHED);
        ProblemDialect mysql = sampleDialect(101L, problem, SqlDialect.MYSQL);
        TestCase existing = sampleTestCase(1001L, mysql, true, "b".repeat(64), "expected/1001.json");

        when(problemRepository.findActiveByIdForUpdate(11L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndDialect(11L, SqlDialect.MYSQL))
                .thenReturn(Optional.of(mysql));
        when(testCaseRepository.save(any(TestCase.class))).thenAnswer(inv -> {
            TestCase saved = inv.getArgument(0);
            saved.setId(1002L);
            return saved;
        });
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(101L)).thenReturn(List.of(existing));

        service.addTestCase(11L, SqlDialect.MYSQL,
                AddTestCaseRequest.builder().seed("INSERT INTO t VALUES (2);").isSample(false).build(), null);

        assertThat(problem.getStatus()).isEqualTo(QuestionStatus.DRAFT);
        assertThat(existing.getExpectedHash()).isNull();
        assertThat(existing.getExpectedOutputKey()).isNull();
        verify(expectedOutputs, never()).refresh(any(), anyList());
    }

    @Test
    void publishRunsWorkerForEveryActiveDialectBeforeMarkingPublished() {
        Problem problem = sampleProblem(12L, QuestionStatus.DRAFT);
        ProblemDialect mysql = sampleDialect(102L, problem, SqlDialect.MYSQL);
        ProblemDialect mssql = sampleDialect(103L, problem, SqlDialect.MSSQL);
        TestCase mysqlCase = sampleTestCase(1002L, mysql, true, null, null);
        TestCase mssqlCase = sampleTestCase(1003L, mssql, true, null, null);

        when(problemRepository.findActiveByIdForUpdate(12L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(12L)).thenReturn(List.of(mysql, mssql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(102L)).thenReturn(List.of(mysqlCase));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(103L)).thenReturn(List.of(mssqlCase));
        doAnswer(inv -> {
            List<TestCase> cases = inv.getArgument(1);
            cases.forEach(c -> {
                c.setExpectedHash("c".repeat(64));
                if (Boolean.TRUE.equals(c.getIsSample())) {
                    c.setExpectedOutputKey("expected/" + c.getId() + ".json");
                }
            });
            return cases.size();
        }).when(expectedOutputs).refresh(any(ProblemDialect.class), anyList());

        var result = service.publishProblem(12L, null);

        assertThat(result.getStatus()).isEqualTo(QuestionStatus.PUBLISHED);
        assertThat(mysqlCase.getExpectedHash()).isEqualTo("c".repeat(64));
        assertThat(mssqlCase.getExpectedHash()).isEqualTo("c".repeat(64));
        verify(expectedOutputs, times(1)).refresh(mysql, List.of(mysqlCase));
        verify(expectedOutputs, times(1)).refresh(mssql, List.of(mssqlCase));
    }

    @Test
    void publishFailureKeepsProblemInDraftStatus() {
        Problem problem = sampleProblem(13L, QuestionStatus.DRAFT);
        ProblemDialect mysql = sampleDialect(104L, problem, SqlDialect.MYSQL);
        TestCase tc = sampleTestCase(1004L, mysql, true, null, null);

        when(problemRepository.findActiveByIdForUpdate(13L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(13L)).thenReturn(List.of(mysql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(104L)).thenReturn(List.of(tc));
        doThrow(new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "Could not generate expected output"))
                .when(expectedOutputs).refresh(mysql, List.of(tc));

        var req = new UpdateProblemRequest();
        req.setStatus(QuestionStatus.PUBLISHED);
        assertThatThrownBy(() -> service.updateProblem(13L, req, null))
                .isInstanceOf(ResponseStatusException.class);
        assertThat(problem.getStatus()).isEqualTo(QuestionStatus.DRAFT);
    }

    @Test
    void publishRejectsMissingActiveDialectsOrIncompleteConfiguration() {
        Problem problem = sampleProblem(14L, QuestionStatus.DRAFT);
        when(problemRepository.findActiveByIdForUpdate(14L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(14L)).thenReturn(List.of());

        assertThatThrownBy(() -> service.publishProblem(14L, null))
                .isInstanceOfSatisfying(AppException.class,
                        ex -> assertThat(ex.getErrorCode()).isEqualTo(ErrorCode.PROBLEM_PUBLISH_REQUIRES_ACTIVE_DIALECT));
        assertThat(problem.getStatus()).isEqualTo(QuestionStatus.DRAFT);
        verify(expectedOutputs, never()).refresh(any(), anyList());
    }

    @Test
    void publishSkipsAlreadyHashedDialectsAndOnlyRunsWorkerForMissingOnes() {
        Problem problem = sampleProblem(16L, QuestionStatus.DRAFT);
        ProblemDialect mysql = sampleDialect(106L, problem, SqlDialect.MYSQL);
        ProblemDialect mssql = sampleDialect(107L, problem, SqlDialect.MSSQL);
        TestCase mysqlCase = sampleTestCase(1006L, mysql, true, null, null);
        TestCase mssqlCase = sampleTestCase(1007L, mssql, true, "e".repeat(64), "expected/1007.json");

        when(problemRepository.findActiveByIdForUpdate(16L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(16L)).thenReturn(List.of(mysql, mssql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(106L)).thenReturn(List.of(mysqlCase));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(107L)).thenReturn(List.of(mssqlCase));

        var result = service.publishProblem(16L, null);

        assertThat(result.getStatus()).isEqualTo(QuestionStatus.PUBLISHED);
        verify(expectedOutputs, times(1)).refresh(mysql, List.of(mysqlCase));
        verify(expectedOutputs, never()).refresh(mssql, List.of(mssqlCase));
    }

    @Test
    void updatingMetadataKeepsPublishedWhileChangingTimeLimitClearsHashesAndDemotesToDraft() {
        Problem problem = sampleProblem(15L, QuestionStatus.PUBLISHED);
        ProblemDialect mysql = sampleDialect(105L, problem, SqlDialect.MYSQL);
        TestCase tc = sampleTestCase(1005L, mysql, true, "d".repeat(64), "expected/1005.json");

        when(problemRepository.findActiveByIdForUpdate(15L)).thenReturn(Optional.of(problem));

        var metadataUpdate = new UpdateProblemRequest();
        metadataUpdate.setTitle("Renamed title");
        metadataUpdate.setVisibility(ProblemVisibility.PRIVATE);
        var updatedMetadata = service.updateProblem(15L, metadataUpdate, null);
        assertThat(updatedMetadata.getStatus()).isEqualTo(QuestionStatus.PUBLISHED);
        assertThat(tc.getExpectedHash()).isEqualTo("d".repeat(64));
        verify(expectedOutputs, never()).refresh(any(), anyList());

        when(problemDialectRepository.findByProblem_Id(15L)).thenReturn(List.of(mysql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(105L)).thenReturn(List.of(tc));

        var timeLimitUpdate = new UpdateProblemRequest();
        timeLimitUpdate.setTimeLimit(2000L);
        var updatedTimeLimit = service.updateProblem(15L, timeLimitUpdate, null);
        assertThat(updatedTimeLimit.getStatus()).isEqualTo(QuestionStatus.DRAFT);
        assertThat(tc.getExpectedHash()).isNull();
        assertThat(tc.getExpectedOutputKey()).isNull();
        verify(expectedOutputs, never()).refresh(any(), anyList());
    }

    private CreateProblemRequest baseCreateRequest() {
        var req = new CreateProblemRequest();
        req.setTitle("Two Sum");
        req.setSlug("two-sum");
        req.setContent("Find two numbers");
        req.setQuestionType(QuestionType.QUERY);
        req.setDifficulty(Difficulty.EASY);
        req.setTimeLimit(1000L);
        return req;
    }

    private Problem sampleProblem(Long id, QuestionStatus status) {
        return Problem.builder()
                .id(id)
                .title("Sample")
                .slug("sample-" + id)
                .contentKey("problems/" + id + "/content.txt")
                .questionType(QuestionType.QUERY)
                .difficulty(Difficulty.EASY)
                .status(status)
                .visibility(ProblemVisibility.PUBLIC)
                .timeLimit(1000L)
                .createdBy(author)
                .build();
    }

    private ProblemDialect sampleDialect(Long id, Problem problem, SqlDialect dialect) {
        return ProblemDialect.builder()
                .id(id)
                .problem(problem)
                .dialect(dialect)
                .schemaContentKey("problems/" + problem.getId() + "/schema.sql")
                .solutionQueryKey("problems/" + problem.getId() + "/solution.sql")
                .isActive(true)
                .build();
    }

    private TestCase sampleTestCase(Long id, ProblemDialect dialect, boolean sample, String hash, String outputKey) {
        return TestCase.builder()
                .id(id)
                .dialect(dialect)
                .seedDataKey("problems/" + dialect.getProblem().getId() + "/seed-" + id + ".sql")
                .isSample(sample)
                .orderIndex(0)
                .expectedHash(hash)
                .expectedOutputKey(outputKey)
                .build();
    }
}
