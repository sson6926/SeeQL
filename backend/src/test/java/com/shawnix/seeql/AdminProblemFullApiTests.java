package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.problem.admin.SaveProblemFullRequest;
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
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.ProblemDialectRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.repository.TopicRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.AdminProblemService;
import com.shawnix.seeql.service.MinioService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

class AdminProblemFullApiTests {

    private ProblemRepository problemRepository;
    private ProblemDialectRepository problemDialectRepository;
    private TestCaseRepository testCaseRepository;
    private UserRepository userRepository;
    private TopicRepository topicRepository;
    private ProblemTopicRepository problemTopicRepository;
    private ContestProblemRepository contestProblemRepository;
    private MinioService minioService;
    private AdminProblemService service;

    @BeforeEach
    void setUp() {
        problemRepository = mock(ProblemRepository.class);
        problemDialectRepository = mock(ProblemDialectRepository.class);
        testCaseRepository = mock(TestCaseRepository.class);
        userRepository = mock(UserRepository.class);
        topicRepository = mock(TopicRepository.class);
        problemTopicRepository = mock(ProblemTopicRepository.class);
        contestProblemRepository = mock(ContestProblemRepository.class);
        minioService = mock(MinioService.class);

        service = new AdminProblemService(
                problemRepository,
                problemDialectRepository,
                testCaseRepository,
                userRepository,
                topicRepository,
                problemTopicRepository,
                contestProblemRepository,
                minioService
        );

        when(problemTopicRepository.findWithTopicsByProblemIds(any())).thenReturn(List.of());
        when(problemDialectRepository.findByProblem_Id(any())).thenReturn(List.of());
    }

    @Test
    void createProblemFullRejectsInvalidOrConflictingSlugBeforeWritingMinio() {
        SaveProblemFullRequest invalidSlugReq = baseFullRequest("Invalid Slug!", QuestionStatus.DRAFT);
        AppException invalidEx = assertThrows(AppException.class, () -> service.createProblemFull(invalidSlugReq, 10L));
        assertEquals(ErrorCode.INVALID_SLUG, invalidEx.getErrorCode());

        SaveProblemFullRequest conflictReq = baseFullRequest("existing-slug", QuestionStatus.DRAFT);
        when(problemRepository.existsBySlugAndDeletedAtIsNull("existing-slug")).thenReturn(true);
        AppException conflictEx = assertThrows(AppException.class, () -> service.createProblemFull(conflictReq, 10L));
        assertEquals(ErrorCode.SLUG_CONFLICT, conflictEx.getErrorCode());

        verifyNoInteractions(minioService);
    }

    @Test
    void createProblemFullRejectsPublishedWhenMissingSchemaOrSolutionOrTestCases() {
        User author = User.builder().id(10L).name("Admin").build();
        when(userRepository.findByIdAndDeletedAtIsNull(10L)).thenReturn(Optional.of(author));
        when(problemRepository.existsBySlugAndDeletedAtIsNull("publish-check")).thenReturn(false);

        SaveProblemFullRequest noDialect = baseFullRequest("publish-check", QuestionStatus.PUBLISHED);
        noDialect.setDialects(List.of());
        AppException noDialectEx = assertThrows(AppException.class, () -> service.createProblemFull(noDialect, 10L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, noDialectEx.getErrorCode());

        SaveProblemFullRequest missingSolution = baseFullRequest("publish-check", QuestionStatus.PUBLISHED);
        missingSolution.setDialects(List.of(
                SaveProblemFullRequest.DialectFullItem.builder()
                        .dialect(SqlDialect.MYSQL)
                        .schema("CREATE TABLE t (id INT);")
                        .solution("   ")
                        .testCases(List.of(SaveProblemFullRequest.TestCaseFullItem.builder()
                                .seed("INSERT INTO t VALUES (1);").isSample(true).orderIndex(0).build()))
                        .build()
        ));
        AppException missingSolEx = assertThrows(AppException.class, () -> service.createProblemFull(missingSolution, 10L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, missingSolEx.getErrorCode());
        assertTrue(missingSolEx.getMessage().contains("MYSQL is missing solution"));

        verify(problemRepository, never()).save(any());
        verifyNoInteractions(minioService);
    }

    @Test
    void createProblemFullPersistsAllInOneTransaction() {
        User author = User.builder().id(10L).name("Admin").build();
        when(userRepository.findByIdAndDeletedAtIsNull(10L)).thenReturn(Optional.of(author));
        when(problemRepository.existsBySlugAndDeletedAtIsNull("two-sum-sql")).thenReturn(false);
        when(topicRepository.findAllById(Set.of())).thenReturn(List.of());
        when(problemTopicRepository.findAllByProblem_Id(42L)).thenReturn(List.of());
        when(problemRepository.save(any(Problem.class))).thenAnswer(inv -> {
            Problem p = inv.getArgument(0);
            p.setId(42L);
            return p;
        });
        when(problemDialectRepository.findByProblem_IdAndDialect(42L, SqlDialect.MYSQL)).thenReturn(Optional.empty());
        when(problemDialectRepository.save(any(ProblemDialect.class))).thenAnswer(inv -> {
            ProblemDialect pd = inv.getArgument(0);
            if (pd.getId() == null) pd.setId(100L);
            return pd;
        });
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(100L)).thenReturn(List.of());
        when(testCaseRepository.save(any(TestCase.class))).thenAnswer(inv -> {
            TestCase tc = inv.getArgument(0);
            if (tc.getId() == null) tc.setId(200L);
            return tc;
        });
        when(minioService.readText("problems/42/content.txt")).thenReturn("Find all rows");

        SaveProblemFullRequest request = baseFullRequest("two-sum-sql", QuestionStatus.PUBLISHED);
        request.setDialects(List.of(
                SaveProblemFullRequest.DialectFullItem.builder()
                        .dialect(SqlDialect.MYSQL)
                        .schema("CREATE TABLE t (id INT);")
                        .solution("SELECT * FROM t;")
                        .testCases(List.of(
                                SaveProblemFullRequest.TestCaseFullItem.builder()
                                        .seed("INSERT INTO t VALUES (1);").isSample(true).orderIndex(0).build()
                        ))
                        .build()
        ));

        var response = service.createProblemFull(request, 10L);

        assertEquals(42L, response.getId());
        assertEquals("two-sum-sql", response.getSlug());
        assertEquals(QuestionStatus.PUBLISHED, response.getStatus());
        verify(minioService).saveText("Find all rows", "problems/42/content.txt");
        verify(minioService).saveText("CREATE TABLE t (id INT);", "problems/42/dialects/mysql/schema.sql");
        verify(minioService).saveText("SELECT * FROM t;", "problems/42/dialects/mysql/solution.sql");
        verify(minioService).saveText("INSERT INTO t VALUES (1);", "problems/42/dialects/mysql/testcases/200/seed.txt");
    }

    @Test
    void updateProblemFullSyncsDialectsTestCasesAndDeactivatesRemovedDialect() {
        User author = User.builder().id(10L).name("Admin").build();
        Problem problem = Problem.builder()
                .id(1L)
                .title("Old Title")
                .slug("old-slug")
                .contentKey("problems/1/content.txt")
                .questionType(QuestionType.QUERY)
                .difficulty(Difficulty.EASY)
                .status(QuestionStatus.DRAFT)
                .visibility(ProblemVisibility.PUBLIC)
                .timeLimit(1000L)
                .createdBy(author)
                .build();

        ProblemDialect mysql = ProblemDialect.builder()
                .id(100L).problem(problem).dialect(SqlDialect.MYSQL)
                .schemaContentKey("problems/1/dialects/mysql/schema.sql")
                .solutionQueryKey("problems/1/dialects/mysql/solution.sql")
                .isActive(true).build();
        ProblemDialect mssql = ProblemDialect.builder()
                .id(101L).problem(problem).dialect(SqlDialect.MSSQL)
                .schemaContentKey("problems/1/dialects/mssql/schema.sql")
                .solutionQueryKey("problems/1/dialects/mssql/solution.sql")
                .isActive(true).build();

        TestCase existingKeep = TestCase.builder().id(10L).dialect(mysql).isSample(true).orderIndex(0).build();
        TestCase existingDelete = TestCase.builder().id(11L).dialect(mysql).isSample(false).orderIndex(1).build();

        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(problemRepository.existsBySlugAndIdNotAndDeletedAtIsNull("new-slug", 1L)).thenReturn(false);
        when(topicRepository.findAllById(Set.of())).thenReturn(List.of());
        when(problemTopicRepository.findAllByProblem_Id(1L)).thenReturn(List.of());
        when(problemDialectRepository.findByProblem_Id(1L)).thenReturn(List.of(mysql, mssql));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(100L))
                .thenReturn(List.of(existingKeep, existingDelete));
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(101L))
                .thenReturn(List.of());
        when(testCaseRepository.save(any(TestCase.class))).thenAnswer(inv -> {
            TestCase tc = inv.getArgument(0);
            if (tc.getId() == null) tc.setId(12L);
            return tc;
        });
        when(minioService.readText(anyString())).thenReturn("text");

        SaveProblemFullRequest request = baseFullRequest("new-slug", QuestionStatus.PUBLISHED);
        request.setDialects(List.of(
                SaveProblemFullRequest.DialectFullItem.builder()
                        .dialect(SqlDialect.MYSQL)
                        .schema("CREATE TABLE t (id INT);")
                        .solution("SELECT * FROM t;")
                        .testCases(List.of(
                                SaveProblemFullRequest.TestCaseFullItem.builder()
                                        .id(10L).seed("INSERT INTO t VALUES (1);").isSample(false).orderIndex(0).build(),
                                SaveProblemFullRequest.TestCaseFullItem.builder()
                                        .id(null).seed("INSERT INTO t VALUES (2);").isSample(true).orderIndex(1).build()
                        ))
                        .build()
        ));

        var result = service.updateProblemFull(1L, request, new UserPrincipal(99L, "admin@example.com", "", List.of("ADMIN")));

        assertEquals("new-slug", result.getSlug());
        assertEquals(QuestionStatus.PUBLISHED, result.getStatus());
        assertFalse(mssql.getIsActive());
        verify(testCaseRepository).deleteAll(List.of(existingDelete));
        verify(minioService).saveText("INSERT INTO t VALUES (1);", "problems/1/dialects/mysql/testcases/10/seed.txt");
        verify(minioService).saveText("INSERT INTO t VALUES (2);", "problems/1/dialects/mysql/testcases/12/seed.txt");
    }

    @Test
    void getProblemByIdWithIncludeDetailsEmbedsSchemaSolutionAndTestCases() {
        User author = User.builder().id(10L).name("Admin").build();
        Problem problem = Problem.builder()
                .id(1L).title("Test").slug("test").contentKey("problems/1/content.txt")
                .questionType(QuestionType.QUERY).difficulty(Difficulty.EASY)
                .status(QuestionStatus.DRAFT).visibility(ProblemVisibility.PUBLIC)
                .timeLimit(1000L).createdBy(author).build();
        ProblemDialect mysql = ProblemDialect.builder()
                .id(100L).problem(problem).dialect(SqlDialect.MYSQL)
                .schemaContentKey("problems/1/dialects/mysql/schema.sql")
                .solutionQueryKey("problems/1/dialects/mysql/solution.sql")
                .isActive(true).build();
        TestCase tc = TestCase.builder().id(10L).dialect(mysql).isSample(true).orderIndex(0)
                .seedDataKey("problems/1/dialects/mysql/testcases/10/seed.txt").build();

        when(problemRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Statement");
        when(problemDialectRepository.findByProblem_Id(1L)).thenReturn(List.of(mysql));
        when(minioService.readText("problems/1/dialects/mysql/schema.sql")).thenReturn("CREATE TABLE t (id INT);");
        when(minioService.readText("problems/1/dialects/mysql/solution.sql")).thenReturn("SELECT * FROM t;");
        when(testCaseRepository.findByDialect_IdOrderByOrderIndexAscIdAsc(100L)).thenReturn(List.of(tc));
        when(minioService.readText("problems/1/dialects/mysql/testcases/10/seed.txt")).thenReturn("INSERT INTO t VALUES (1);");

        var detail = service.getProblemById(1L, true);

        assertEquals(1, detail.getDialects().size());
        var dialectInfo = detail.getDialects().get(0);
        assertEquals("CREATE TABLE t (id INT);", dialectInfo.getSchemaContent());
        assertEquals("SELECT * FROM t;", dialectInfo.getSolutionSql());
        assertEquals(1, dialectInfo.getTestCases().size());
        assertEquals("INSERT INTO t VALUES (1);", dialectInfo.getTestCases().get(0).getSeed());
    }

    private SaveProblemFullRequest baseFullRequest(String slug, QuestionStatus status) {
        return SaveProblemFullRequest.builder()
                .title("Test Problem")
                .slug(slug)
                .content("Find all rows")
                .questionType(QuestionType.QUERY)
                .difficulty(Difficulty.EASY)
                .status(status)
                .visibility(ProblemVisibility.PUBLIC)
                .timeLimit(1000L)
                .topicIds(Set.of())
                .dialects(List.of())
                .build();
    }
}
