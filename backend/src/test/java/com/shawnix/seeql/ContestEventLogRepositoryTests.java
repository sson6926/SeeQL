package com.shawnix.seeql;

import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.repository.ContestEventLogRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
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
