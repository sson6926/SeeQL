package com.shawnix.seeql;

import com.shawnix.seeql.service.StudentDashboardService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertNotNull;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import(StudentDashboardService.class)
@EnabledIfSystemProperty(named = "dashboard.live-db", matches = "true")
class StudentDashboardLiveDatabaseTests {
    @Autowired
    private StudentDashboardService service;

    @Test
    void queriesAndProjectionsWorkAgainstLocalMysql() {
        assertNotNull(service.streak(1L));
        assertNotNull(service.activity(1L, LocalDate.now().getYear()));
        assertNotNull(service.difficultyProgress(1L));
        assertNotNull(service.topicProgress(1L));
        assertNotNull(service.recommendations(1L));
        assertNotNull(service.upcomingContests(1L));
    }
}
