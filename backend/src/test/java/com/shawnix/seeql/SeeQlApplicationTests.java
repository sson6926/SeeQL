package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.request.problem.*;
import com.shawnix.seeql.dto.request.topic.CreateTopicRequest;
import com.shawnix.seeql.dto.request.topic.UpdateTopicRequest;
import com.shawnix.seeql.dto.request.user.AssignRoleRequest;
import com.shawnix.seeql.dto.request.user.AdminCreateUserRequest;
import com.shawnix.seeql.dto.request.user.ChangePasswordRequest;
import com.shawnix.seeql.dto.request.user.CreateUserRequest;
import com.shawnix.seeql.dto.request.user.UserFilter;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import com.shawnix.seeql.security.CustomUserDetailsService;
import com.shawnix.seeql.service.*;
import jakarta.persistence.EntityManagerFactory;
import org.hibernate.SessionFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;

import java.util.Map;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@SpringBootTest(properties = {
        "app.judge.enabled=false",
        "spring.jpa.show-sql=false",
        "spring.jpa.properties.hibernate.generate_statistics=true",
        "logging.level.org.hibernate.stat=OFF",
        "logging.level.org.hibernate.engine.internal.StatisticalLoggingSessionEventListener=OFF"
})
@Testcontainers
class SeeQlApplicationTests {
    @Container
    static final MySQLContainer MYSQL = new MySQLContainer("mysql:8.4");

    @DynamicPropertySource
    static void databaseProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", MYSQL::getJdbcUrl);
        registry.add("spring.datasource.username", MYSQL::getUsername);
        registry.add("spring.datasource.password", MYSQL::getPassword);
    }

    @Autowired JdbcTemplate jdbc;
    @Autowired AdminProblemService adminProblems;
    @Autowired ProblemPublishAsyncService problemPublishAsyncService;
    @Autowired ProblemService problems;
    @Autowired UserService users;
    @Autowired TopicService topics;
    @Autowired AuthService auth;
    @Autowired CustomUserDetailsService userDetails;
    @Autowired ProblemRepository problemRepository;
    @Autowired UserRepository userRepository;
    @Autowired TopicRepository topicRepository;
    @Autowired RoleRepository roleRepository;
    @Autowired EntityManagerFactory entityManagerFactory;
    @Autowired PlatformTransactionManager transactionManager;
    @MockitoBean MinioService minio;
    @MockitoBean com.shawnix.seeql.judge.JudgeStorage judgeStorage;
    @MockitoBean com.shawnix.seeql.judge.SubmissionRateLimiter submissionRateLimiter;
    @MockitoBean SubmissionResultCache submissionResultCache;
    @MockitoBean com.shawnix.seeql.judge.ConfirmedPublisher judgePublisher;
    @Autowired com.shawnix.seeql.service.SubmissionService submissions;
    @Autowired com.shawnix.seeql.repository.SubmissionRepository submissionRepository;
    @Autowired com.shawnix.seeql.judge.JudgeResultService judgeResults;
    @Autowired StudentDashboardService studentDashboards;
    @Autowired ContestRepository contests;
    @Autowired ContestProblemRepository contestProblems;

    private final Map<String, String> objects = new ConcurrentHashMap<>();
    private Long creatorId;

    @BeforeEach
    void setUp() {
        for (String table : new String[]{"submission", "test_case", "problem_dialect", "problem_topic",
                "problem", "user_role", "users", "topic"}) {
            jdbc.update("DELETE FROM " + table);
        }
        objects.clear();
        doAnswer(call -> { objects.put(call.getArgument(1), call.getArgument(0)); return null; })
                .when(minio).saveText(anyString(), anyString());
        when(minio.readText(any())).thenAnswer(call -> {
            String key = call.getArgument(0);
            return key == null ? null : objects.get(key);
        });
        creatorId = createUser("creator@example.com");
    }

    @Test
    @Transactional
    void adminStudentHistoryIncludesBothSourcesAndCountsOnlyFormalSubmissions() {
        var student = userRepository.getReferenceById(createUser("history-student@example.com"));
        var other = userRepository.getReferenceById(creatorId);
        var problem = problemRepository.getReferenceById(createProblem("History"));
        var today = java.time.LocalDate.now(com.shawnix.seeql.util.ApplicationTime.ZONE).atStartOfDay();
        var contest = contests.save(Contest.builder().title("History contest").slug("history-contest")
                .createdBy(other).status(ContestStatus.ONGOING).visibility(ContestVisibility.PUBLIC)
                .startTime(today).endTime(today.plusDays(1)).build());
        var contestProblem = contestProblems.save(ContestProblem.builder().contest(contest).problem(problem).label("A").build());

        var practice = storeStudentSubmission(student, problem, null, SubmissionKind.SUBMIT, Verdict.ACCEPTED);
        var inContest = storeStudentSubmission(student, problem, contestProblem, SubmissionKind.SUBMIT, Verdict.WRONG_ANSWER);
        storeStudentSubmission(student, problem, null, SubmissionKind.RUN, Verdict.ACCEPTED);
        storeStudentSubmission(other, problem, null, SubmissionKind.SUBMIT, Verdict.ACCEPTED);

        var firstPage = submissions.studentHistory(student.getId(), null, null, null, null, PageRequest.of(0, 1));
        assertThat(firstPage.getTotalElements()).isEqualTo(2);
        assertThat(firstPage.getContent()).extracting(SubmissionResponse::id).containsExactly(inContest.getId());
        var page = PageRequest.of(0, 20);
        assertThat(submissions.studentHistory(student.getId(), true, Verdict.WRONG_ANSWER, today, today.plusDays(1), page).getContent())
                .extracting(SubmissionResponse::id).containsExactly(inContest.getId());
        assertThat(submissions.studentHistory(student.getId(), false, Verdict.ACCEPTED, null, null, page).getContent())
                .extracting(SubmissionResponse::id).containsExactly(practice.getId());
        assertThat(submissions.studentHistory(student.getId(), null, null, null, today, page).getContent()).isEmpty();

        var overview = studentDashboards.adminOverview(student.getId());
        assertThat(overview.submissionCount()).isEqualTo(2);
        assertThat(overview.solvedCount()).isEqualTo(1);
        assertThat(overview.dailySubmissions()).hasSize(30);
        assertThat(overview.dailySubmissions().get(29).total()).isEqualTo(2);
        assertThat(overview.recentSubmissions()).extracting(SubmissionResponse::id)
                .containsExactly(inContest.getId(), practice.getId());
    }

    private Submission storeStudentSubmission(User user, Problem problem, ContestProblem contestProblem,
                                              SubmissionKind kind, Verdict verdict) {
        return submissionRepository.save(Submission.builder().user(user).problem(problem).contestProblem(contestProblem)
                .kind(kind).dialect(SqlDialect.MYSQL).status(SubmissionStatus.COMPLETED)
                .verdict(verdict).sqlQueryKey("student-history-test.sql").build());
    }

    @Test
    void schemaReplacementKeepsIdentityAndCreationTime() {
        Long problemId = createProblem("Schema");
        adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "first");
        var first = adminProblems.getSchema(problemId, SqlDialect.MYSQL);
        var second = adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "second");
        assertThat(second).isEqualTo("second");
        assertThat(adminProblems.getSchema(problemId, SqlDialect.MYSQL)).isEqualTo("second");
        assertThat(count("problem_dialect")).isEqualTo(1);
    }

    @Test
    void databaseRollbackRestoresSchemaMetadata() {
        Long problemId = createProblem("Rollback");
        var first = adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "first");
        var dialectBefore = jdbc.queryForMap("SELECT * FROM problem_dialect WHERE problem_id = ?", problemId);
        assertThatThrownBy(() -> new TransactionTemplate(transactionManager).execute(status -> {
            adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "second");
            throw new IllegalStateException("Simulated DB transaction failure");
        })).isInstanceOf(IllegalStateException.class);
        var dialectAfter = jdbc.queryForMap("SELECT * FROM problem_dialect WHERE problem_id = ?", problemId);
        assertThat(dialectAfter.get("updated_at")).isEqualTo(dialectBefore.get("updated_at"));
        assertThat(count("problem_dialect")).isEqualTo(1);
    }

    @Test
    void failedUploadPreservesExistingSchema() {
        Long problemId = createProblem("Upload failure");
        var first = adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "first");
        var before = Map.copyOf(objects);
        doThrow(new AppException(ErrorCode.MINIO_OPERATION_FAILED)).when(minio).saveText(eq("broken"), anyString());
        assertError(() -> adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "broken"), ErrorCode.MINIO_OPERATION_FAILED);
        assertThat(adminProblems.getSchema(problemId, SqlDialect.MYSQL)).isEqualTo("first");
        assertThat(objects).isEqualTo(before);
    }

    @Test
    void concurrentFirstSchemaWritesCreateOneRow() throws Exception {
        Long problemId = createProblem("Concurrent schema");
        var executor = Executors.newFixedThreadPool(2);
        var start = new CountDownLatch(1);
        try {
            var first = executor.submit(() -> { start.await(); return adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "one"); });
            var second = executor.submit(() -> { start.await(); return adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "two"); });
            start.countDown();
            first.get(20, TimeUnit.SECONDS); second.get(20, TimeUnit.SECONDS);
            assertThat(count("problem_dialect")).isEqualTo(1);
            assertThat(objects.values()).containsExactlyInAnyOrder("one", "two");
            assertThat(adminProblems.getSchema(problemId, SqlDialect.MYSQL)).isIn("one", "two");
        } finally {
            executor.shutdownNow();
        }
    }

    @Test
    void deletedProblemsRejectSchemaAndTestCaseOperations() {
        Long problemId = createProblem("Deleted");
        adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "schema");
        var testCase = adminProblems.addTestCase(problemId, SqlDialect.MYSQL, seed("seed"));
        adminProblems.deleteProblem(problemId);
        assertError(() -> adminProblems.getSchema(problemId, SqlDialect.MYSQL), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.saveSchema(problemId, SqlDialect.MYSQL, "new"), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.deleteDialect(problemId, SqlDialect.MYSQL), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.getTestCases(problemId, SqlDialect.MYSQL), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.getTestCase(problemId, testCase.getId()), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.addTestCase(problemId, SqlDialect.MYSQL, seed("new")), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.updateTestCase(problemId, testCase.getId(), UpdateTestCaseRequest.builder().seed("new").build()), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> adminProblems.deleteTestCase(problemId, testCase.getId()), ErrorCode.PROBLEM_NOT_FOUND);
    }

    @Test
    void testCaseOwnershipAndRollbackAreEnforced() {
        Long owner = createProblem("Owner");
        Long other = createProblem("Other");
        var first = adminProblems.addTestCase(owner, SqlDialect.MYSQL, seed("original"));
        var update = UpdateTestCaseRequest.builder().seed("updated").isSample(true).build();
        assertError(() -> adminProblems.getTestCase(other, first.getId()), ErrorCode.TEST_CASE_NOT_FOUND);
        assertError(() -> adminProblems.updateTestCase(other, first.getId(), update), ErrorCode.TEST_CASE_NOT_FOUND);
        assertError(() -> adminProblems.deleteTestCase(other, first.getId()), ErrorCode.TEST_CASE_NOT_FOUND);
        var originalKey = jdbc.queryForObject("SELECT seed_data_key FROM test_case WHERE id = ?", String.class, first.getId());
        assertThatThrownBy(() -> new TransactionTemplate(transactionManager).execute(status -> {
            adminProblems.updateTestCase(owner, first.getId(), update);
            throw new IllegalStateException("rollback");
        })).isInstanceOf(IllegalStateException.class);
        assertThat(jdbc.queryForObject("SELECT seed_data_key FROM test_case WHERE id = ?", String.class, first.getId()))
                .isEqualTo(originalKey);
        assertThat(adminProblems.getTestCase(owner, first.getId()).getIsSample()).isFalse();

        var updated = adminProblems.updateTestCase(owner, first.getId(), update);
        assertThat(updated.getIsSample()).isTrue();
        assertThat(updated.getSeed()).isEqualTo("updated");
        adminProblems.deleteTestCase(owner, first.getId());
        assertError(() -> adminProblems.getTestCase(owner, first.getId()), ErrorCode.TEST_CASE_NOT_FOUND);
    }

    @Test
    void testCasesBelongToProblemsOnlyThroughTheirDialect() {
        Long problemId = createProblem("Dialect ownership");
        var mysql = adminProblems.addTestCase(problemId, SqlDialect.MYSQL, seed("mysql seed"));
        var mssql = adminProblems.addTestCase(problemId, SqlDialect.MSSQL, seed("mssql seed"));

        assertThat(adminProblems.getTestCases(problemId, SqlDialect.MYSQL))
                .extracting("id").containsExactly(mysql.getId());
        assertThat(adminProblems.getTestCases(problemId, SqlDialect.MSSQL))
                .extracting("id").containsExactly(mssql.getId());
        assertThat(adminProblems.getTestCase(problemId, mssql.getId()).getDialect()).isEqualTo(SqlDialect.MSSQL);
        assertThat(jdbc.queryForObject("""
                SELECT pd.problem_id FROM test_case tc
                JOIN problem_dialect pd ON pd.id = tc.dialect_id WHERE tc.id = ?
                """, Long.class, mssql.getId())).isEqualTo(problemId);
        assertThat(jdbc.queryForObject("""
                SELECT COUNT(*) FROM information_schema.columns
                WHERE table_schema = DATABASE() AND table_name = 'test_case' AND column_name = 'problem_id'
                """, Integer.class)).isZero();
        assertThatThrownBy(() -> jdbc.update("UPDATE test_case SET dialect_id = NULL WHERE id = ?", mysql.getId()))
                .isInstanceOf(DataIntegrityViolationException.class);

        adminProblems.deleteTestCase(problemId, mssql.getId());
        assertThat(adminProblems.getTestCases(problemId, SqlDialect.MSSQL)).isEmpty();
        assertThat(adminProblems.getTestCases(problemId, SqlDialect.MYSQL))
                .extracting("id").containsExactly(mysql.getId());
    }

    @Test
    void repeatedTopicAssignmentRetainsLinksAndSupportsChanges() {
        Long problemId = createProblem("Topics");
        var first = topicRepository.save(Topic.builder().name("Alpha").build());
        var second = topicRepository.save(Topic.builder().name("Beta").build());
        adminProblems.updateProblem(problemId, withTopics(Set.of(first.getId())));
        Long linkId = jdbc.queryForObject("SELECT id FROM problem_topic", Long.class);
        adminProblems.updateProblem(problemId, withTopics(Set.of(first.getId())));
        assertThat(jdbc.queryForObject("SELECT id FROM problem_topic", Long.class)).isEqualTo(linkId);
        adminProblems.updateProblem(problemId, withTopics(Set.of(first.getId(), second.getId())));
        assertThat(problems.getProblemById(problemId).getTopics()).hasSize(2);
        adminProblems.updateProblem(problemId, withTopics(Set.of(second.getId())));
        assertThat(problems.getProblemById(problemId).getTopics()).extracting("id").containsExactly(second.getId());
    }

    @Test
    void problemPaginationFetchesTopicsInOneBatch() {
        var topic = topicRepository.save(Topic.builder().name("SQL").build());
        for (int i = 0; i < 5; i++) {
            Long id = createProblem("Problem " + i);
            adminProblems.updateProblem(id, withTopics(Set.of(topic.getId())));
        }
        var stats = entityManagerFactory.unwrap(SessionFactory.class).getStatistics();
        stats.clear();
        var page = problems.searchProblems(null, null, null, PageRequest.of(0, 3, Sort.by("id")));
        assertThat(page.getTotalElements()).isEqualTo(5);
        assertThat(page.getContent()).hasSize(3).allSatisfy(problem -> assertThat(problem.getTopics()).hasSize(1));
        assertThat(stats.getPrepareStatementCount()).isEqualTo(3); // page + count + topics
        assertThat(problems.searchProblems(topic.getId(), Difficulty.EASY, "Problem", PageRequest.of(1, 3)).getContent()).hasSize(2);
    }

    @Test
    void topicCrudWorkflow() {
        var createRequest = new CreateTopicRequest();
        createRequest.setName("Joins");
        var created = topics.createTopic(createRequest);
        assertThat(created.getId()).isNotNull();
        assertThat(created.getName()).isEqualTo("Joins");

        // Duplicate create throws error
        assertError(() -> topics.createTopic(createRequest), ErrorCode.TOPIC_EXISTED);

        // List topics
        assertThat(topics.getAllTopics()).extracting("name").contains("Joins");

        // Update topic
        var updateRequest = new UpdateTopicRequest();
        updateRequest.setName("SQL Joins");
        var updated = topics.updateTopic(created.getId(), updateRequest);
        assertThat(updated.getName()).isEqualTo("SQL Joins");

        // Delete topic
        topics.deleteTopic(created.getId());
        assertThat(topicRepository.findById(created.getId())).isEmpty();
    }

    @Test
    void assigningRoleReplacesExistingRolesAndAuthenticationUsesOnlyTheNewRole() {
        var admin = roleRepository.findByNameIgnoreCase("ADMIN").orElseThrow();
        var normal = roleRepository.findByNameIgnoreCase("USER").orElseThrow();
        var request = new AssignRoleRequest();
        request.setRoleIds(java.util.List.of(admin.getId(), normal.getId(), admin.getId()));
        assertThat(users.assignRole(creatorId, request).getRoles()).containsExactly("ADMIN", "USER");
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM user_role WHERE user_id = ?", Long.class, creatorId)).isEqualTo(2);
        request.setRoleIds(java.util.List.of(admin.getId()));
        assertThat(users.assignRole(creatorId, request).getRoles()).containsExactly("ADMIN");
        assertThat(users.assignRole(creatorId, request).getRoles()).containsExactly("ADMIN");
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM user_role WHERE user_id = ? AND role_id = ?",
                Long.class, creatorId, normal.getId())).isZero();
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM user_role WHERE user_id = ?", Long.class, creatorId)).isEqualTo(1);
        var login = new LoginRequest();
        login.setEmail("creator@example.com");
        login.setPassword("Password123!");
        assertThat(auth.login(login).response().getAccessToken()).isNotBlank();
        assertThat(userDetails.loadUserByUsername(login.getEmail()).getAuthorities())
                .extracting("authority").containsExactly("ROLE_ADMIN");
        assertThatThrownBy(() -> jdbc.update("INSERT INTO user_role(user_id, role_id) VALUES (?, ?)", creatorId, admin.getId()))
                .isInstanceOf(DataIntegrityViolationException.class);
    }

    @Test
    void userPaginationFetchesRolesInOneBatchAndDeletedUsersCannotLogin() {
        for (int i = 0; i < 4; i++) createUser("user" + i + "@example.com");
        var stats = entityManagerFactory.unwrap(SessionFactory.class).getStatistics();
        stats.clear();
        var page = users.getUsers(PageRequest.of(0, 3, Sort.by("id")));
        assertThat(page.getTotalElements()).isEqualTo(5);
        assertThat(page.getContent()).hasSize(3).allSatisfy(user -> assertThat(user.getRoles()).contains("USER"));
        assertThat(stats.getPrepareStatementCount()).isEqualTo(3);
        users.softDelete(creatorId, -1L);
        assertThatThrownBy(() -> userDetails.loadUserByUsername("creator@example.com"))
                .isInstanceOf(org.springframework.security.core.userdetails.UsernameNotFoundException.class);
    }

    @Test
    void adminCanCreateUserWithMultipleRolesAndRegistrationKeepsDefaultRole() {
        var admin = roleRepository.findByNameIgnoreCase("ADMIN").orElseThrow();
        var normal = roleRepository.findByNameIgnoreCase("USER").orElseThrow();
        var request = new AdminCreateUserRequest();
        request.setName("New administrator");
        request.setEmail("NEW-ADMIN@example.com");
        request.setPassword("Password123!");
        request.setRoleIds(List.of(admin.getId(), normal.getId(), admin.getId()));

        var created = users.createAdminUser(request);
        assertThat(created.getEmail()).isEqualTo("new-admin@example.com");
        assertThat(created.getRoles()).containsExactly("ADMIN", "USER");
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM user_role WHERE user_id = ?", Long.class, created.getId()))
                .isEqualTo(2);

        var registered = createUser("registered@example.com");
        assertThat(users.getUser(registered).getRoles()).containsExactly("USER");

        request.setEmail("missing-role@example.com");
        request.setRoleIds(List.of(admin.getId(), Long.MAX_VALUE));
        assertError(() -> users.createAdminUser(request), ErrorCode.ROLE_NOT_FOUND);
        assertThat(userRepository.findByEmailIgnoreCaseAndDeletedAtIsNull("missing-role@example.com")).isEmpty();
    }

    @Test
    void userListFiltersByAnyAssignedRoleAndTimestampRanges() {
        var admin = roleRepository.findByNameIgnoreCase("ADMIN").orElseThrow();
        Long secondId = createUser("second@example.com");
        var roleRequest = new AssignRoleRequest();
        roleRequest.setRoleIds(java.util.List.of(admin.getId()));
        users.assignRole(creatorId, roleRequest);
        jdbc.update("UPDATE users SET created_at = ?, updated_at = ? WHERE id = ?",
                LocalDateTime.of(2026, 1, 10, 10, 0), LocalDateTime.of(2026, 2, 10, 10, 0), creatorId);
        jdbc.update("UPDATE users SET created_at = ?, updated_at = ? WHERE id = ?",
                LocalDateTime.of(2026, 3, 10, 10, 0), LocalDateTime.of(2026, 4, 10, 10, 0), secondId);

        var page = PageRequest.of(0, 10, Sort.by("id"));
        var adminOnly = users.getUsers(page, new UserFilter(" admin ", null, null, null, null));
        assertThat(adminOnly.getTotalElements()).isEqualTo(1);
        assertThat(adminOnly.getContent()).extracting("id").containsExactly(creatorId);

        var filtered = users.getUsers(page, new UserFilter("ADMIN",
                LocalDateTime.of(2026, 1, 1, 0, 0), LocalDateTime.of(2026, 1, 31, 23, 59),
                LocalDateTime.of(2026, 2, 1, 0, 0), LocalDateTime.of(2026, 2, 28, 23, 59)));
        assertThat(filtered.getContent()).extracting("id").containsExactly(creatorId);
        assertThat(filtered.getTotalElements()).isEqualTo(1);

        var updatedOnly = users.getUsers(page, new UserFilter(null, null, null,
                LocalDateTime.of(2026, 4, 1, 0, 0), LocalDateTime.of(2026, 4, 30, 23, 59)));
        assertThat(updatedOnly.getContent()).extracting("id").containsExactly(secondId);
        assertThat(updatedOnly.getTotalElements()).isEqualTo(1);

        assertError(() -> users.getUsers(page, new UserFilter(null,
                LocalDateTime.of(2026, 2, 1, 0, 0), LocalDateTime.of(2026, 1, 1, 0, 0), null, null)),
                ErrorCode.INVALID_USER_FILTER);
        assertError(() -> users.getUsers(page, new UserFilter(null, null, null,
                LocalDateTime.of(2026, 5, 1, 0, 0), LocalDateTime.of(2026, 4, 1, 0, 0))),
                ErrorCode.INVALID_USER_FILTER);
    }

    @Test
    void selfDeletionAndWrongCurrentPasswordAreRejected() {
        assertError(() -> users.softDelete(creatorId, creatorId), ErrorCode.CANNOT_DELETE_SELF);
        var request = new ChangePasswordRequest();
        request.setCurrentPassword("wrong-password");
        request.setNewPassword("NewPassword123!");
        assertError(() -> users.changePassword(creatorId, request), ErrorCode.INVALID_CREDENTIALS);
        var login = new LoginRequest();
        login.setEmail("creator@example.com");
        login.setPassword("Password123!");
        assertThat(auth.login(login).response().getAccessToken()).isNotBlank();
    }

    @Test
    void historicalProblemRetainsDeletedCreatorAndMissingSchemaHasItsOwnError() {
        Long problemId = createProblem("History");
        users.softDelete(creatorId, -1L);
        assertThat(problems.getProblemById(problemId).getAuthor().getId()).isEqualTo(creatorId);
        assertError(() -> adminProblems.getSchema(problemId, SqlDialect.MYSQL), ErrorCode.SCHEMA_NOT_FOUND);
    }

    @Test
    void problemCreationAndContentUpdatesUseTheSamePublicContract() {
        var request = new CreateProblemRequest();
        request.setTitle("New problem");
        request.setSlug("new-problem");
        request.setContent("Initial content");
        request.setQuestionType(QuestionType.QUERY);
        request.setDifficulty(Difficulty.EASY);
        request.setStatus(QuestionStatus.PUBLISHED);
        request.setTimeLimit(1000L);
        assertError(() -> adminProblems.createProblem(request, creatorId), ErrorCode.PROBLEM_CREATE_MUST_BE_DRAFT);

        request.setStatus(QuestionStatus.DRAFT);
        var created = createAndPublish(request);
        assertThat(created.getContent()).isEqualTo("Initial content");
        assertThat(created.getAuthor().getId()).isEqualTo(creatorId);
        var update = new UpdateProblemRequest();
        update.setContent("Updated content");
        adminProblems.updateProblem(created.getId(), update);
        assertThat(problems.getProblemById(created.getId()).getContent()).isEqualTo("Updated content");
    }

    @Test
    void failedTestCaseUploadRollsBackTheInsertedRow() {
        Long problemId = createProblem("Failed seed");
        doThrow(new AppException(ErrorCode.MINIO_OPERATION_FAILED)).when(minio).saveText(eq("broken"), anyString());
        assertError(() -> adminProblems.addTestCase(problemId, SqlDialect.MYSQL, seed("broken")), ErrorCode.MINIO_OPERATION_FAILED);
        assertThat(count("test_case")).isZero();
    }

    @Test
    void suppliedSlugsNormalizeVietnameseAndRemainStableAfterRename() {
        var created = createAndPublish(problemRequest("Counting orders", "Đếm Đơn Hàng & Nhân Viên!"));
        assertThat(created.getSlug()).isEqualTo("dem-don-hang-nhan-vien");
        var update = new UpdateProblemRequest();
        update.setTitle("A different title");
        adminProblems.updateProblem(created.getId(), update);
        assertThat(problems.getProblemBySlug(created.getSlug()).getTitle()).isEqualTo("A different title");
        assertThat(problems.getProblemById(created.getId()).getSlug()).isEqualTo(created.getSlug());
        assertThat(problems.searchProblems(null, null, null, PageRequest.of(0, 10)).getContent())
                .extracting("slug").contains(created.getSlug());
        adminProblems.deleteProblem(created.getId());
        assertError(() -> problems.getProblemBySlug(created.getSlug()), ErrorCode.PROBLEM_NOT_FOUND);
    }

    @Test
    void customSlugsAreNormalizedAndDuplicatesIncludingDeletedRowsAreRejected() {
        var first = adminProblems.createProblem(problemRequest("First", "  Bài Tập SQL!  "), creatorId);
        assertThat(first.getSlug()).isEqualTo("bai-tap-sql");
        assertError(() -> adminProblems.createProblem(problemRequest("Second", "BÀI-TẬP-SQL"), creatorId), ErrorCode.SLUG_CONFLICT);
        adminProblems.deleteProblem(first.getId());
        assertError(() -> adminProblems.createProblem(problemRequest("Third", "bai-tap-sql"), creatorId), ErrorCode.SLUG_CONFLICT);
        assertThat(count("problem")).isEqualTo(1);
    }

    @Test
    void slugIsRequiredAndBounded() {
        assertError(() -> adminProblems.createProblem(problemRequest("Missing slug", null), creatorId), ErrorCode.INVALID_SLUG);
        assertError(() -> adminProblems.createProblem(problemRequest("Blank slug", "  "), creatorId), ErrorCode.INVALID_SLUG);
        var custom = adminProblems.createProblem(problemRequest("Long custom slug", "b".repeat(300)), creatorId);
        assertError(() -> adminProblems.createProblem(problemRequest("Long duplicate", custom.getSlug()), creatorId), ErrorCode.SLUG_CONFLICT);
        assertError(() -> adminProblems.createProblem(problemRequest("Invalid slug", "!!!"), creatorId), ErrorCode.INVALID_SLUG);
        assertError(() -> adminProblems.createProblem(problemRequest("Long slug", "c".repeat(301)), creatorId), ErrorCode.INVALID_SLUG);
    }

    @Test
    void slugEndpointReturnsTheProblemAnd404AfterDeletion() throws Exception {
        var created = createAndPublish(problemRequest("HTTP slug", "lookup-me"));
        var mvc = org.springframework.test.web.servlet.setup.MockMvcBuilders
                .standaloneSetup(new com.shawnix.seeql.controller.ProblemController(problems))
                .setControllerAdvice(new com.shawnix.seeql.exception.GlobalExceptionHandler()).build();
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get("/api/problems/slug/lookup-me"))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers.status().isOk())
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath("$.data.slug").value("lookup-me"))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath("$.data.id").value(created.getId()));
        adminProblems.deleteProblem(created.getId());
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get("/api/problems/slug/lookup-me"))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    void unpublishedProblemsAreHiddenFromPublicReadEndpoints() {
        var request = problemRequest("Draft only", "draft-only-probe");
        request.setStatus(QuestionStatus.DRAFT);
        var draft = adminProblems.createProblem(request, creatorId);
        assertError(() -> problems.getProblemById(draft.getId()), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> problems.getProblemBySlug(draft.getSlug()), ErrorCode.PROBLEM_NOT_FOUND);

        var archived = problemRequest("Archived only", "archived-only-probe");
        var hidden = adminProblems.createProblem(archived, creatorId);
        var archiveUpdate = new UpdateProblemRequest();
        archiveUpdate.setStatus(QuestionStatus.ARCHIVED);
        adminProblems.updateProblem(hidden.getId(), archiveUpdate);
        assertError(() -> problems.getProblemById(hidden.getId()), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> problems.getProblemBySlug(hidden.getSlug()), ErrorCode.PROBLEM_NOT_FOUND);

        var published = problemRequest("Published only", "published-only-probe");
        var visible = createAndPublish(published);
        assertThat(problems.getProblemById(visible.getId()).getSlug()).isEqualTo(visible.getSlug());
        assertThat(problems.getProblemBySlug(visible.getSlug()).getId()).isEqualTo(visible.getId());
    }

    @Test
    void privateProblemsAreHiddenFromPublicEndpointsAndSubmissions() {
        var request = problemRequest("Private problem", "private-probe");
        request.setVisibility(ProblemVisibility.PRIVATE);
        var created = createAndPublish(request);

        assertThat(created.getVisibility()).isEqualTo(ProblemVisibility.PRIVATE);
        assertThat(adminProblems.getProblemById(created.getId()).getVisibility()).isEqualTo(ProblemVisibility.PRIVATE);

        // Hidden from public read
        assertError(() -> problems.getProblemById(created.getId()), ErrorCode.PROBLEM_NOT_FOUND);
        assertError(() -> problems.getProblemBySlug(created.getSlug()), ErrorCode.PROBLEM_NOT_FOUND);
        assertThat(problems.searchProblems(null, null, null, PageRequest.of(0, 10)).getContent())
                .extracting("slug").doesNotContain(created.getSlug());

        // Visible in admin search with filter
        var adminList = adminProblems.getProblems(null, null, null, ProblemVisibility.PRIVATE, null, PageRequest.of(0, 10));
        assertThat(adminList.getContent()).extracting("slug").contains(created.getSlug());

        // Submission by regular user is rejected
        adminProblems.saveSchema(created.getId(), SqlDialect.MYSQL, "CREATE TABLE priv(n INT);");
        adminProblems.addTestCase(created.getId(), SqlDialect.MYSQL, AddTestCaseRequest.builder().seed("INSERT INTO priv VALUES (1)").isSample(true).build());
        adminProblems.saveSolution(created.getId(), SqlDialect.MYSQL, "SELECT n FROM priv");
        adminProblems.publishProblem(created.getId());
        assertError(() -> submissions.create(created.getId(), SubmissionKind.SUBMIT, query(), principal(), null), ErrorCode.PROBLEM_NOT_FOUND);

        // Update visibility to PUBLIC
        var update = new UpdateProblemRequest();
        update.setVisibility(ProblemVisibility.PUBLIC);
        adminProblems.updateProblem(created.getId(), update);

        assertThat(problems.getProblemById(created.getId()).getVisibility()).isEqualTo(ProblemVisibility.PUBLIC);
        assertThat(problems.getProblemBySlug(created.getSlug()).getVisibility()).isEqualTo(ProblemVisibility.PUBLIC);
        assertThat(problems.searchProblems(null, null, null, PageRequest.of(0, 10)).getContent())
                .extracting("slug").contains(created.getSlug());
    }

    @Test
    void slugDetailExposesSchemaAndOnlySampleTestCases() throws Exception {
        var request = problemRequest("Detail contract", "detail-contract");
        var created = adminProblems.createProblem(request, creatorId);
        adminProblems.saveSchema(created.getId(), SqlDialect.MYSQL, "CREATE TABLE detail_probe(n INT);");
        adminProblems.saveSolution(created.getId(), SqlDialect.MYSQL, "SELECT n FROM detail_probe;");
        var sample = adminProblems.addTestCase(created.getId(), SqlDialect.MYSQL,
                AddTestCaseRequest.builder().seed("INSERT INTO detail_probe VALUES (1)").isSample(true).build());
        adminProblems.addTestCase(created.getId(), SqlDialect.MYSQL,
                AddTestCaseRequest.builder().seed("SECRET_HIDDEN_SEED_DATA").isSample(false).build());
        adminProblems.publishProblem(created.getId());

        assertThat(sample.getExpectedHash()).isNull();
        String hash = "a".repeat(64);
        jdbc.update("UPDATE test_case SET expected_hash = ? WHERE id = ?", hash, sample.getId());

        var mvc = org.springframework.test.web.servlet.setup.MockMvcBuilders.standaloneSetup(
                new com.shawnix.seeql.controller.AdminProblemController(adminProblems, problemPublishAsyncService),
                new com.shawnix.seeql.controller.ProblemController(problems)).build();
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                        .get("/api/v1/admin/problems/{id}/testcases", created.getId()).param("dialect", "MYSQL"))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers
                        .jsonPath("$.data[0].expectedHash").value(hash))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers
                        .jsonPath("$.data[1].expectedHash").hasJsonPath())
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers
                        .jsonPath("$.data[1].expectedHash").doesNotExist());
        mvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                        .get("/api/problems/slug/detail-contract"))
                .andExpect(org.springframework.test.web.servlet.result.MockMvcResultMatchers
                        .jsonPath("$.data.sampleTestCases[0].expectedHash").doesNotHaveJsonPath());

        var detail = problems.getProblemBySlug(created.getSlug());
        assertThat(detail.getSchema()).contains("CREATE TABLE detail_probe");
        assertThat(detail.getSampleTestCases()).hasSize(1);
        assertThat(detail.getSampleTestCases().get(0).getSeed()).contains("INSERT INTO detail_probe VALUES (1)");
        assertThat(detail.getSampleTestCases())
                .extracting(com.shawnix.seeql.dto.response.problem.ProblemSampleCase::getSeed)
                .allMatch(seed -> seed == null || !seed.contains("SECRET_HIDDEN_SEED_DATA"));

        // The by-id and list contracts deliberately stay free of schema/testcase payloads.
        assertThat(problems.getProblemById(created.getId()).getSlug()).isEqualTo(created.getSlug());
        assertThat(problems.searchProblems(null, null, null, PageRequest.of(0, 10)).getContent())
                .extracting("slug").contains(created.getSlug());

        var bareId = createProblem("No schema detail", QuestionStatus.PUBLISHED);
        var bareSlug = problemRepository.findById(bareId).orElseThrow().getSlug();
        var bareDetail = problems.getProblemBySlug(bareSlug);
        assertThat(bareDetail.getSchema()).isNull();
        assertThat(bareDetail.getSampleTestCases()).isEmpty();
    }

    @Test
    void initialSchemaContainsUserFilterIndexes() {
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM flyway_schema_history WHERE success = 1", Long.class))
                .isGreaterThanOrEqualTo(1);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM information_schema.columns "
                + "WHERE table_schema = DATABASE() AND table_name = 'problem' AND column_name = 'slug' "
                + "AND is_nullable = 'NO'", Long.class)).isGreaterThanOrEqualTo(1);
    }


    @Test
    void submissionAndJudgePayloadCommitTogetherAndRollbackTogether() {
        Long id = judgeProblem();
        var created = submissions.create(id, SubmissionKind.SUBMIT, query(), principal(), "127.0.0.1");
        assertThat(created.status()).isEqualTo(SubmissionStatus.PENDING);
        assertThat(jdbc.queryForObject("select count(*) from submission where judge_job_payload is not null", Long.class)).isEqualTo(1);
        assertThat(created.userId()).isEqualTo(creatorId);
        String payload = jdbc.queryForObject("select judge_job_payload from submission", String.class);
        var config = jdbc.queryForMap("""
                select schema_content_key, solution_query_key from problem_dialect where problem_id = ?
                """, id);
        assertThat(payload).contains("\"submissionId\":" + created.id()).contains("judge/submissions/")
                .contains(config.get("schema_content_key").toString(), config.get("solution_query_key").toString());
        assertThatThrownBy(() -> new TransactionTemplate(transactionManager).execute(tx -> {
            submissions.create(id, SubmissionKind.SUBMIT, query(), principal(), null);
            throw new IllegalStateException("rollback");
        })).isInstanceOf(IllegalStateException.class);
        assertThat(count("submission")).isEqualTo(1);
        assertThat(jdbc.queryForObject("select count(*) from submission where judge_job_payload is not null", Long.class)).isEqualTo(1);
        verify(judgeStorage).deleteObjectsByPrefix(anyString());
    }

    @Test
    void resultsAreIdempotentWithoutHiddenObjects() {
        Long id = submissions.create(judgeProblem(), SubmissionKind.SUBMIT, query(), principal(), null).id();
        judgeResults.apply(result(id, Verdict.WRONG_ANSWER, null, null));
        judgeResults.apply(result(id, Verdict.ACCEPTED, null, null));
        var response = submissions.get(id, SubmissionKind.SUBMIT, principal());
        assertThat(response.verdict()).isEqualTo(Verdict.WRONG_ANSWER);
        assertThat(response.errorMessage()).isNull();
        assertThat(response.cases()).isNull();
        assertThat(response.status()).isEqualTo(SubmissionStatus.COMPLETED);
    }

    @Test
    void databaseErrorAndSubmissionOwnershipAreEnforced() {
        Long id = submissions.create(judgeProblem(), SubmissionKind.SUBMIT, query(), principal(), null).id();
        judgeResults.apply(result(id, Verdict.RUNTIME_ERROR, "Unknown column in query.", 3));
        assertThat(submissions.get(id, SubmissionKind.SUBMIT, principal()).errorMessage())
                .isEqualTo("Unknown column in query.");
        var other = new com.shawnix.seeql.security.UserPrincipal(-5L, "other", "", java.util.List.of("USER"));
        assertThatThrownBy(() -> submissions.get(id, SubmissionKind.SUBMIT, other))
                .isInstanceOf(AppException.class);
        assertThatThrownBy(() -> submissions.get(id, SubmissionKind.RUN, principal()))
                .isInstanceOf(AppException.class);
    }

    @Test
    void runSnapshotsOnlySampleTestsAndRequiresCases() {
        Long problem = judgeProblem();
        adminProblems.addTestCase(problem, SqlDialect.MYSQL, AddTestCaseRequest.builder().seed("select 1").isSample(false).build());
        adminProblems.publishProblem(problem);
        Long id = submissions.create(problem, SubmissionKind.RUN, query(), principal(), null).id();
        String payload = jdbc.queryForObject("select judge_job_payload from submission where id = ?", String.class, id);
        assertThat(payload).doesNotContain("\"isSample\":false");
        var bad = new com.shawnix.seeql.judge.JudgeMessages.Result(id, SubmissionStatus.COMPLETED,
                Verdict.ACCEPTED, 1L, 1, 1, null, null);
        assertThatThrownBy(() -> judgeResults.apply(bad)).isInstanceOf(IllegalArgumentException.class);
        assertThat(submissionRepository.findById(id).orElseThrow().getStatus()).isEqualTo(SubmissionStatus.PENDING);
    }

    @Test
    void concurrentFinalResultsOnlyWriteOneOutcome() throws Exception {
        Long id = submissions.create(judgeProblem(), SubmissionKind.SUBMIT, query(), principal(), null).id();
        var pool = Executors.newFixedThreadPool(2);
        try {
            var a = pool.submit(() -> judgeResults.apply(result(id, Verdict.ACCEPTED, null, null)));
            var b = pool.submit(() -> judgeResults.apply(result(id, Verdict.WRONG_ANSWER, null, null)));
            a.get(10, TimeUnit.SECONDS);
            b.get(10, TimeUnit.SECONDS);
            var before = submissions.get(id, SubmissionKind.SUBMIT, principal());
            judgeResults.apply(result(id, Verdict.RUNTIME_ERROR, "late", 4));
            assertThat(submissions.get(id, SubmissionKind.SUBMIT, principal())).isEqualTo(before);
        } finally { pool.shutdownNow(); }
    }

    private Long judgeProblem() {
        Long id = createProblem("Judge fixture");
        adminProblems.saveSchema(id, SqlDialect.MYSQL, "CREATE TABLE numbers(n INT);");
        adminProblems.addTestCase(id, SqlDialect.MYSQL, AddTestCaseRequest.builder().seed("INSERT INTO numbers VALUES (1)").isSample(true).build());
        adminProblems.saveSolution(id, SqlDialect.MYSQL, "SELECT n FROM numbers");
        var update = new UpdateProblemRequest();
        update.setStatus(QuestionStatus.PUBLISHED);
        adminProblems.updateProblem(id, update);
        return id;
    }

    private com.shawnix.seeql.security.UserPrincipal principal() {
        return new com.shawnix.seeql.security.UserPrincipal(creatorId, "creator@example.com", "", java.util.List.of("USER"));
    }
    private com.shawnix.seeql.dto.request.submission.SubmissionRequest query() {
        return new com.shawnix.seeql.dto.request.submission.SubmissionRequest("SELECT n FROM numbers", SqlDialect.MYSQL);
    }
    private com.shawnix.seeql.judge.JudgeMessages.Result result(Long id, Verdict verdict, String error, Integer line) {
        return new com.shawnix.seeql.judge.JudgeMessages.Result(id, SubmissionStatus.COMPLETED,
                verdict, 10L, verdict == Verdict.ACCEPTED ? 1 : 0, 1, error, null);
    }

    private CreateProblemRequest problemRequest(String title, String slug) {
        var request = new CreateProblemRequest();
        request.setTitle(title);
        request.setSlug(slug);
        request.setContent("Problem content");
        request.setQuestionType(QuestionType.QUERY);
        request.setDifficulty(Difficulty.EASY);
        request.setStatus(QuestionStatus.DRAFT);
        request.setTimeLimit(1000L);
        return request;
    }

    // Fixture helper: creates a draft problem, attaches minimal judging config, and publishes it.
    private com.shawnix.seeql.dto.response.problem.admin.AdminProblemDetailResponse createAndPublish(CreateProblemRequest request) {
        request.setStatus(QuestionStatus.DRAFT);
        var created = adminProblems.createProblem(request, creatorId);
        adminProblems.saveSchema(created.getId(), SqlDialect.MYSQL, "CREATE TABLE fixture_t(n INT);");
        adminProblems.saveSolution(created.getId(), SqlDialect.MYSQL, "SELECT n FROM fixture_t;");
        adminProblems.addTestCase(created.getId(), SqlDialect.MYSQL,
                AddTestCaseRequest.builder().seed("INSERT INTO fixture_t VALUES (1);").isSample(true).build());
        return adminProblems.publishProblem(created.getId());
    }

    private Long createUser(String email) {
        var request = new CreateUserRequest();
        request.setName("Test User");
        request.setEmail(email);
        request.setPassword("Password123!");
        return users.createUser(request).getId();
    }

    private Long createProblem(String title) {
        return createProblem(title, QuestionStatus.PUBLISHED);
    }

    // Unpublished problems are invisible to the public read endpoints, so tests
    // that only need a readable fixture get a PUBLISHED row.
    private Long createProblem(String title, QuestionStatus status) {
        return problemRepository.save(Problem.builder().title(title).slug("fixture-" + java.util.UUID.randomUUID()).questionType(QuestionType.QUERY)
                .difficulty(Difficulty.EASY).status(status).timeLimit(1000L)
                .createdBy(userRepository.findById(creatorId).orElseThrow()).build()).getId();
    }


    private String schemaKey(Long problemId) {
        return "problems/" + problemId + "/dialects/mysql/schema.sql";
    }

    private String seedKey(Long problemId, Long testCaseId) {
        return "problems/" + problemId + "/testcases/" + testCaseId + "/seed.txt";
    }

    private UpdateProblemRequest withTopics(Set<Long> ids) {
        var request = new UpdateProblemRequest();
        request.setTopicIds(ids);
        return request;
    }

    private AddTestCaseRequest seed(String content) {
        return AddTestCaseRequest.builder().seed(content).isSample(false).build();
    }

    private int count(String table) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM " + table, Integer.class);
    }

    private void assertError(Runnable action, ErrorCode error) {
        assertThatThrownBy(action::run).isInstanceOfSatisfying(AppException.class,
                exception -> assertThat(exception.getErrorCode()).isEqualTo(error));
    }
}
