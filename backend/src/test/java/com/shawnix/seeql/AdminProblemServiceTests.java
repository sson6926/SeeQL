package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemDialect;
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

class AdminProblemServiceTests {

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
    void createProblemAlwaysStartsAsDraftEvenWhenPublishedRequested() {
        User author = User.builder().id(10L).name("Admin").build();
        when(userRepository.findByIdAndDeletedAtIsNull(10L)).thenReturn(Optional.of(author));
        when(problemRepository.save(any(Problem.class))).thenAnswer(inv -> {
            Problem p = inv.getArgument(0);
            p.setId(42L);
            return p;
        });
        when(problemRepository.existsBySlugAndDeletedAtIsNull("my-problem")).thenReturn(false);
        when(topicRepository.findAllById(Set.of())).thenReturn(List.of());
        when(problemTopicRepository.findAllByProblem_Id(42L)).thenReturn(List.of());
        when(minioService.readText("problems/42/content.txt")).thenReturn("Find all users");

        CreateProblemRequest request = new CreateProblemRequest();
        request.setTitle("My Problem");
        request.setSlug("my-problem");
        request.setContent("Find all users");
        request.setQuestionType(QuestionType.QUERY);
        request.setDifficulty(Difficulty.EASY);
        request.setStatus(QuestionStatus.PUBLISHED);
        request.setVisibility(ProblemVisibility.PUBLIC);
        request.setTimeLimit(1000L);

        var response = service.createProblem(request, 10L);

        assertEquals(QuestionStatus.DRAFT, response.getStatus());
        assertEquals(42L, response.getId());
        verify(minioService).saveText("Find all users", "problems/42/content.txt");
    }

    @Test
    void publishProblemSucceedsWhenAllActiveDialectsAreComplete() {
        Problem problem = readyDraftProblem(1L, 10L);
        ProblemDialect mysql = activeDialect(100L, problem, SqlDialect.MYSQL, "schema.sql", "solution.sql");

        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Problem statement");
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of(mysql));
        when(testCaseRepository.countByDialect_Id(100L)).thenReturn(2L);

        var result = service.publishProblem(1L, adminPrincipal(99L));

        assertEquals(QuestionStatus.PUBLISHED, result.getStatus());
        assertEquals(QuestionStatus.PUBLISHED, problem.getStatus());
    }

    @Test
    void publishProblemRejectsEmptyContent() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("   ");

        AppException ex = assertThrows(AppException.class, () -> service.publishProblem(1L));

        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, ex.getErrorCode());
        assertTrue(ex.getMessage().contains("content"));
        assertEquals(QuestionStatus.DRAFT, problem.getStatus());
    }

    @Test
    void publishProblemRejectsTimeLimitAboveMax() {
        Problem problem = readyDraftProblem(1L, 10L);
        problem.setTimeLimit(35_000L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Valid content");

        AppException ex = assertThrows(AppException.class, () -> service.publishProblem(1L));

        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, ex.getErrorCode());
        assertTrue(ex.getMessage().contains("time limit"));
    }

    @Test
    void publishProblemRejectsWhenNoActiveDialectsExist() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Valid content");
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of());

        AppException ex = assertThrows(AppException.class, () -> service.publishProblem(1L));

        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, ex.getErrorCode());
        assertTrue(ex.getMessage().contains("active SQL dialect"));
    }

    @Test
    void publishProblemRejectsMissingSchemaOrSolutionOrTestCases() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Valid content");

        ProblemDialect missingSchema = activeDialect(101L, problem, SqlDialect.MYSQL, "", "solution.sql");
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of(missingSchema));
        AppException schemaEx = assertThrows(AppException.class, () -> service.publishProblem(1L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, schemaEx.getErrorCode());
        assertTrue(schemaEx.getMessage().contains("MYSQL is missing schema"));

        ProblemDialect missingSolution = activeDialect(102L, problem, SqlDialect.MSSQL, "schema.sql", "");
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of(missingSolution));
        AppException solutionEx = assertThrows(AppException.class, () -> service.publishProblem(1L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, solutionEx.getErrorCode());
        assertTrue(solutionEx.getMessage().contains("MSSQL is missing solution"));

        ProblemDialect zeroTests = activeDialect(103L, problem, SqlDialect.MSSQL, "schema.sql", "solution.sql");
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of(zeroTests));
        when(testCaseRepository.countByDialect_Id(103L)).thenReturn(0L);
        AppException zeroTestEx = assertThrows(AppException.class, () -> service.publishProblem(1L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, zeroTestEx.getErrorCode());
        assertTrue(zeroTestEx.getMessage().contains("MSSQL"));

        when(testCaseRepository.countByDialect_Id(103L)).thenReturn(101L);
        AppException tooManyTestsEx = assertThrows(AppException.class, () -> service.publishProblem(1L));
        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, tooManyTestsEx.getErrorCode());
    }

    @Test
    void publishProblemRejectsNonOwnerTeacher() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));

        UserPrincipal otherTeacher = new UserPrincipal(20L, "teacher@example.com", "", List.of("TEACHER"));
        AppException ex = assertThrows(AppException.class, () -> service.publishProblem(1L, otherTeacher));

        assertEquals(ErrorCode.FORBIDDEN, ex.getErrorCode());
        verify(problemDialectRepository, never()).findByProblem_IdAndIsActiveTrue(any());
    }

    @Test
    void updateProblemToPublishedEnforcesValidationAndDoesNotWriteContentOnFailure() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(problemDialectRepository.findByProblem_IdAndIsActiveTrue(1L)).thenReturn(List.of());

        UpdateProblemRequest request = new UpdateProblemRequest();
        request.setContent("Updated content");
        request.setStatus(QuestionStatus.PUBLISHED);

        AppException ex = assertThrows(AppException.class, () -> service.updateProblem(1L, request));

        assertEquals(ErrorCode.PROBLEM_NOT_READY_TO_PUBLISH, ex.getErrorCode());
        assertEquals(QuestionStatus.DRAFT, problem.getStatus());
        verify(minioService, never()).saveText(anyString(), anyString());
    }

    @Test
    void updateProblemToArchivedSkipsPublishValidation() {
        Problem problem = readyDraftProblem(1L, 10L);
        when(problemRepository.findActiveByIdForUpdate(1L)).thenReturn(Optional.of(problem));
        when(minioService.readText("problems/1/content.txt")).thenReturn("Valid content");

        UpdateProblemRequest request = new UpdateProblemRequest();
        request.setStatus(QuestionStatus.ARCHIVED);

        var result = service.updateProblem(1L, request);

        assertEquals(QuestionStatus.ARCHIVED, result.getStatus());
        verify(problemDialectRepository, never()).findByProblem_IdAndIsActiveTrue(any());
    }

    private Problem readyDraftProblem(Long problemId, Long authorId) {
        return Problem.builder()
                .id(problemId)
                .title("Test Problem")
                .slug("test-problem")
                .contentKey("problems/" + problemId + "/content.txt")
                .questionType(QuestionType.QUERY)
                .difficulty(Difficulty.EASY)
                .status(QuestionStatus.DRAFT)
                .visibility(ProblemVisibility.PUBLIC)
                .timeLimit(1000L)
                .createdBy(User.builder().id(authorId).name("Author").build())
                .build();
    }

    private ProblemDialect activeDialect(Long id, Problem problem, SqlDialect dialect, String schemaKey, String solutionKey) {
        return ProblemDialect.builder()
                .id(id)
                .problem(problem)
                .dialect(dialect)
                .schemaContentKey(schemaKey)
                .solutionQueryKey(solutionKey)
                .isActive(true)
                .build();
    }

    private UserPrincipal adminPrincipal(Long id) {
        return new UserPrincipal(id, "admin@example.com", "", List.of("ADMIN"));
    }
}
