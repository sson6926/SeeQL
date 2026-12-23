package com.shawnix.seeql;

import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.repository.ContestEventLogRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;
import java.time.LocalDateTime;
import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Testcontainers
class ContestEventLogRepositoryTests {
    @Container
    static final MySQLContainer MYSQL = new MySQLContainer("mysql:8.4");

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", MYSQL::getJdbcUrl);
        registry.add("spring.datasource.username", MYSQL::getUsername);
        registry.add("spring.datasource.password", MYSQL::getPassword);
        registry.add("spring.jpa.hibernate.ddl-auto", () -> "validate");
    }

    @Autowired EntityManager em;
    @Autowired ContestEventLogRepository logs;
    @Autowired SubmissionRepository submissions;
    @Autowired JdbcTemplate jdbc;

    @Test
    void icpcFreezesBySubmissionTimeEvenWhenJudgingFinishesLater() {
        jdbc.update("""
                insert into problem (id, title, slug, question_type, difficulty, status, time_limit_ms, created_by)
                values (100, 'ICPC test', 'icpc-test', 'QUERY', 'EASY', 'PUBLISHED', 1000, 1)
                """);
        jdbc.update("""
                insert into contest (id, title, slug, mode, status, visibility, start_time, end_time, created_by)
                values (100, 'ICPC test', 'icpc-test', 'ICPC', 'ONGOING', 'PUBLIC',
                        '2026-12-20 09:00:00', '2026-12-20 12:00:00', 1)
                """);
        jdbc.update("insert into contest_problem (id, contest_id, problem_id, label, point) values (100, 100, 100, 'A', 100)");
        jdbc.update("""
                insert into submission (id, user_id, problem_id, contest_problem_id, sql_query_key, dialect,
                                        status, verdict, kind, submitted_at, finished_at)
                values (100, 1, 100, 100, 'first.sql', 'MYSQL', 'COMPLETED', 'WRONG_ANSWER', 'SUBMIT',
                        '2026-12-20 09:10:00', '2026-12-20 09:11:00'),
                       (101, 1, 100, 100, 'second.sql', 'MYSQL', 'COMPLETED', 'ACCEPTED', 'SUBMIT',
                        '2026-12-20 09:20:00', '2026-12-20 09:31:00'),
                       (102, 1, 100, 100, 'error.sql', 'MYSQL', 'INTERNAL_SERVER_ERROR', null, 'SUBMIT',
                        '2026-12-20 09:12:00', '2026-12-20 09:13:00'),
                       (103, 1, 100, 100, 'preview.sql', 'MYSQL', 'COMPLETED', 'ACCEPTED', 'RUN',
                        '2026-12-20 09:15:00', '2026-12-20 09:16:00'),
                       (104, 1, 100, 100, 'after-freeze.sql', 'MYSQL', 'COMPLETED', 'WRONG_ANSWER', 'SUBMIT',
                        '2026-12-20 09:30:00', '2026-12-20 09:31:00')
                """);
        var start = LocalDateTime.of(2026, 12, 20, 9, 0);
        var end = start.plusHours(3);
        assertThat(submissions.findIcpcSubmissions(100L, start, end, start.plusMinutes(30)))
                .extracting(SubmissionRepository.IcpcSubmission::getVerdict)
                .containsExactly(Verdict.WRONG_ANSWER, Verdict.ACCEPTED);
        assertThat(submissions.findIcpcSubmissions(100L, start, end, null))
                .extracting(SubmissionRepository.IcpcSubmission::getVerdict)
                .containsExactly(Verdict.WRONG_ANSWER, Verdict.ACCEPTED, Verdict.WRONG_ANSWER);
    }

    @Test
    void countsAllParticipantsFiltersNamesAndKeepsContestsSeparate() {
        User an = user("An");
        User binh = user("Binh");
        User zero = user("Zero");
        Contest contest = contest("first", an);
        Contest other = contest("second", an);
        for (User user : java.util.List.of(an, binh, zero)) {
            em.persist(ContestParticipant.builder().contest(contest).user(user).build());
        }
        log(contest, an, "one");
        log(contest, binh, "two");
        log(contest, binh, "three");
        log(other, an, "other contest");
        em.flush();
        em.clear();

        var result = logs.findParticipantViolations(contest.getId(), null);
        assertThat(result).extracting(r -> r.user().getName()).containsExactly("Binh", "An", "Zero");
        assertThat(result).extracting(r -> r.violationCount()).containsExactly(2L, 1L, 0L);
        assertThat(logs.findParticipantViolations(contest.getId(), "AN"))
                .extracting(r -> r.user().getId()).containsExactly(an.getId());
        assertThat(logs.findParticipantViolations(contest.getId(), "missing")).isEmpty();
        assertThat(logs.findByContest_IdAndUser_IdOrderByCreatedAtDescIdDesc(contest.getId(), an.getId()))
                .extracting(ContestEventLog::getMessage).containsExactly("one");
        assertThat(logs.findByContest_IdAndUser_IdOrderByCreatedAtDescIdDesc(contest.getId(), binh.getId()))
                .extracting(ContestEventLog::getMessage).containsExactly("three", "two");
    }

    private User user(String name) {
        User user = User.builder().name(name).email(name + "@event.test").password("unused").build();
        em.persist(user);
        return user;
    }

    private Contest contest(String slug, User creator) {
        Contest contest = Contest.builder().title(slug).slug(slug).createdBy(creator)
                .status(ContestStatus.UPCOMING).visibility(ContestVisibility.PUBLIC)
                .startTime(LocalDateTime.now().plusDays(1)).endTime(LocalDateTime.now().plusDays(2)).build();
        em.persist(contest);
        return contest;
    }

    private void log(Contest contest, User user, String message) {
        em.persist(ContestEventLog.builder().contest(contest).user(user).type("TAB_SWITCH").message(message).build());
    }
}
