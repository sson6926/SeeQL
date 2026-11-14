package com.shawnix.seeql;

import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.service.AdminDashboardService;
import com.shawnix.seeql.service.StudentDashboardService;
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
import java.util.List;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import({AdminDashboardService.class, StudentDashboardService.class, AdminDashboardLiveDatabaseTests.Config.class})
@EnabledIfSystemProperty(named = "dashboard.live-db", matches = "true")
class AdminDashboardLiveDatabaseTests {
    @TestConfiguration
    static class Config {
        @Bean
        Clock dashboardClock() { return Clock.systemUTC(); }
    }
    @Autowired AdminDashboardService service;
    @Autowired UserRepository users;
    @Autowired EntityManager entityManager;
    @Autowired StudentDashboardService studentService;

    @Test
    void nativeQueriesWorkWithRollbackFixtures() {
        long totalBefore = service.userStats().totalUsers();
        long adminsBefore = service.roleDistribution().stream().filter(row -> row.roleKey().equals("ADMIN"))
                .findFirst().orElseThrow().count();
        String suffix = UUID.randomUUID().toString();
        User user = users.saveAndFlush(User.builder().name("Dashboard test")
                .email("dashboard-" + suffix + "@example.test").password("unused").build());
        entityManager.createNativeQuery("insert into user_role(user_id, role_id) select :id, id from role where name in ('USER', 'TEACHER', 'ADMIN')")
                .setParameter("id", user.getId()).executeUpdate();
        assertEquals(totalBefore + 1, service.userStats().totalUsers());
        assertEquals(adminsBefore + 1, service.roleDistribution().stream().filter(row -> row.roleKey().equals("ADMIN"))
                .findFirst().orElseThrow().count());
        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);
        entityManager.createNativeQuery("""
                insert into problem(title, slug, question_type, difficulty, status, time_limit_ms, created_by)
                values ('Dashboard fixture', :slug, 'QUERY', 'EASY', 'PUBLISHED', 1000, :userId)
                """).setParameter("slug", suffix).setParameter("userId", user.getId()).executeUpdate();
        long problemId = ((Number) entityManager.createNativeQuery("select id from problem where slug = :slug")
                .setParameter("slug", suffix).getSingleResult()).longValue();
        entityManager.createNativeQuery("""
                insert into contest(title, slug, status, visibility, start_time, end_time, created_by)
                values ('Dashboard fixture', :slug, 'ONGOING', 'PRIVATE', :start, :end, :userId)
                """).setParameter("slug", suffix).setParameter("start", now.minusMinutes(5))
                .setParameter("end", now.plusMinutes(90)).setParameter("userId", user.getId()).executeUpdate();
        long contestId = ((Number) entityManager.createNativeQuery("select id from contest where slug = :slug")
                .setParameter("slug", suffix).getSingleResult()).longValue();
        entityManager.createNativeQuery("insert into contest_participant(contest_id, user_id) values (:contest, :userId)")
                .setParameter("contest", contestId).setParameter("userId", user.getId()).executeUpdate();
        entityManager.createNativeQuery("insert into contest_problem(contest_id, problem_id, label) values (:contest, :problem, 'A')")
                .setParameter("contest", contestId).setParameter("problem", problemId).executeUpdate();
        long contestProblemId = ((Number) entityManager.createNativeQuery("select id from contest_problem where contest_id = :contest")
                .setParameter("contest", contestId).getSingleResult()).longValue();
        long submissionsBefore = service.submissionTrends().last7Days().stream().mapToLong(row -> row.submissions()).sum();
        entityManager.createNativeQuery("""
                insert into submission(user_id, problem_id, sql_query_key, dialect, status, verdict, kind,
                                       submitted_at, contest_problem_id)
                values (:userId, :problem, 'test-only', 'MYSQL', 'COMPLETED', 'ACCEPTED', 'SUBMIT', :now, :cp)
                """).setParameter("userId", user.getId()).setParameter("problem", problemId)
                .setParameter("now", now).setParameter("cp", contestProblemId).executeUpdate();
        assertEquals(submissionsBefore + 1, service.submissionTrends().last7Days().stream()
                .mapToLong(row -> row.submissions()).sum());
        var contest = service.contests().stream().filter(row -> row.id() == contestId).findFirst().orElseThrow();
        assertEquals(1, contest.participantsCount());
        assertEquals(1, contest.submittedCount());
        assertEquals("HAPPENING", contest.status());
        assertTrue(service.difficultyStats().easy().solved() > 0);
        assertEquals(1, studentService.streak(user.getId()).currentStreak());
        assertTrue(studentService.activity(user.getId(), now.getYear()).heatmapWeeks().stream()
                .flatMap(List::stream).anyMatch(day -> day.count() == 1));
        assertEquals(7, service.submissionTrends().last7Days().size());
        assertEquals(24, service.peakHours().size());
        assertNotNull(service.contests());
    }
}
