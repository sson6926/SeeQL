package com.shawnix.seeql;

import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.service.TeacherDashboardService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import({TeacherDashboardService.class, TeacherDashboardLiveDatabaseTests.Config.class})
@EnabledIfSystemProperty(named = "dashboard.live-db", matches = "true")
class TeacherDashboardLiveDatabaseTests {
    @TestConfiguration
    static class Config {
        @Bean
        Clock dashboardClock() {
            return Clock.systemUTC();
        }
    }

    @Autowired TeacherDashboardService service;
    @Autowired UserRepository users;
    @Autowired EntityManager entityManager;

    @Test
    void teacherScopeCountsAndNativeProjectionsWorkWithRealRows() {
        long teacher = user("TEACHER");
        long otherTeacher = user("TEACHER");
        long learner = user("USER");
        long owned = problem(teacher);
        long borrowed = problem(otherTeacher);
        long contest = insert("""
                insert into contest(title, slug, status, visibility, start_time, end_time, created_by)
                values ('Teacher dashboard test', :slug, 'ONGOING', 'PRIVATE', :start, :end, :owner)
                """, "slug", UUID.randomUUID().toString(), "start", LocalDateTime.now(ZoneOffset.UTC).minusMinutes(5),
                "end", LocalDateTime.now(ZoneOffset.UTC).plusMinutes(90), "owner", teacher);
        insert("insert into contest_participant(contest_id, user_id) values (:contest, :learner)",
                "contest", contest, "learner", learner);
        long contestProblem = insert("insert into contest_problem(contest_id, problem_id, label) values (:contest, :problem, 'A')",
                "contest", contest, "problem", borrowed);
        submit(learner, owned, null, "SUBMIT", "WRONG_ANSWER", null);
        submit(learner, owned, null, "SUBMIT", "WRONG_ANSWER", null);
        submit(learner, owned, null, "SUBMIT", "ACCEPTED", null);
        submit(learner, owned, null, "SUBMIT", "RUNTIME_ERROR", "You have an error in your SQL syntax");
        submit(learner, borrowed, contestProblem, "SUBMIT", "TIME_LIMIT_EXCEEDED", null);
        // These attempts must not appear on this teacher's dashboard.
        submit(learner, borrowed, null, "SUBMIT", "WRONG_ANSWER", null);
        submit(learner, owned, null, "RUN", "WRONG_ANSWER", null);
        submit(teacher, owned, null, "SUBMIT", "WRONG_ANSWER", null);

        var recent = service.recentProblems(teacher);
        assertEquals(1, recent.size());
        assertEquals(owned, recent.get(0).id());
        assertEquals("PUBLISHED", recent.get(0).status());
        assertEquals(1, service.difficultyStats(teacher).easy().total());
        var errors = service.submissionErrors(teacher);
        assertEquals(4, errors.stream().mapToLong(row -> row.count()).sum());
        assertEquals(1, errors.stream().filter(row -> row.key().equals("syntax")).findFirst().orElseThrow().count());
        var struggling = service.strugglingProblems(teacher);
        assertEquals(2, struggling.size());
        assertEquals(borrowed, struggling.get(0).id());
        assertEquals(25, struggling.get(1).passRate());
        assertEquals(3, struggling.get(1).failedCount());
        var trends = service.submissionTrends(teacher);
        assertEquals(5, trends.last7Days().stream().mapToLong(row -> row.submissions()).sum());
        assertEquals(1, trends.last7Days().stream().mapToLong(row -> row.accepted()).sum());
        assertEquals(4, trends.last4Weeks().stream().mapToLong(row -> row.errorCount()).sum());
        var contests = service.contests(teacher);
        assertEquals(1, contests.size());
        assertEquals(contest, contests.get(0).id());
        assertEquals(1, contests.get(0).submittedCount());
        assertEquals(1, contests.get(0).participantsCount());
        assertTrue(service.contests(otherTeacher).isEmpty());
    }

    private long user(String role) {
        User user = users.saveAndFlush(User.builder().name("Teacher dashboard test")
                .email(UUID.randomUUID() + "@example.test").password("unused").build());
        entityManager.createNativeQuery("insert into user_role(user_id, role_id) select :userId, id from role where name = :role")
                .setParameter("userId", user.getId()).setParameter("role", role).executeUpdate();
        return user.getId();
    }

    private long problem(long teacher) {
        return insert("""
                insert into problem(title, slug, question_type, difficulty, status, time_limit_ms, created_by)
                values ('Teacher dashboard test', :slug, 'QUERY', 'EASY', 'PUBLISHED', 1000, :owner)
                """, "slug", UUID.randomUUID().toString(), "owner", teacher);
    }

    private void submit(long user, long problem, Long contestProblem, String kind, String verdict, String error) {
        insert("""
                insert into submission(user_id, problem_id, sql_query_key, dialect, status, verdict, kind,
                                       submitted_at, contest_problem_id, error_message)
                values (:user, :problem, 'test-only', 'MYSQL', 'COMPLETED', :verdict, :kind, :now, :cp, :error)
                """, "user", user, "problem", problem, "verdict", verdict, "kind", kind,
                "now", LocalDateTime.now(ZoneOffset.UTC), "cp", contestProblem, "error", error);
    }

    private long insert(String sql, Object... parameters) {
        var query = entityManager.createNativeQuery(sql);
        for (int i = 0; i < parameters.length; i += 2) {
            query.setParameter((String) parameters[i], parameters[i + 1]);
        }
        query.executeUpdate();
        return ((Number) entityManager.createNativeQuery("select last_insert_id()").getSingleResult()).longValue();
    }
}
