package com.shawnix.seeql;

import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;
import java.time.LocalDateTime;
import static org.assertj.core.api.Assertions.assertThat;

@Testcontainers
class HcmTimestampMigrationTests {
    @Container
    static final MySQLContainer MYSQL = new MySQLContainer("mysql:8.4");

    @Test
    void upgradesUtcRowsOncePreservesExpiryAndLeavesLocalSchedulesAlone() {
        String url = MYSQL.getJdbcUrl()
                + "?connectionTimeZone=%2B07:00&forceConnectionTimeZoneToSession=true";
        var source = new DriverManagerDataSource(url, MYSQL.getUsername(), MYSQL.getPassword());
        var jdbc = new JdbcTemplate(source);
        Flyway.configure().dataSource(source).target("11").load().migrate();
        assertThat(jdbc.queryForObject("select @@session.time_zone", String.class)).isEqualTo("+07:00");
        jdbc.update("""
                insert into problem (id, title, slug, question_type, difficulty, status, time_limit_ms, created_by)
                values (100, 'Timezone test', 'timezone-test', 'QUERY', 'EASY', 'PUBLISHED', 1000, 1)
                """);
        jdbc.update("""
                insert into contest (id, title, slug, status, visibility, start_time, end_time, created_by)
                values (100, 'Local contest', 'local-contest', 'UPCOMING', 'PUBLIC',
                        '2026-12-20 09:00:00', '2026-12-20 10:00:00', 1)
                """);
        jdbc.update("insert into contest_problem (id, contest_id, problem_id, label, point) values (100, 100, 100, 'A', 100)");
        jdbc.update("""
                insert into contest_problem_result (contest_problem_id, user_id, last_submit_at)
                values (100, 1, '2026-12-19 18:00:00')
                """);
        jdbc.update("""
                insert into submission (id, user_id, problem_id, sql_query_key, dialect, status, kind,
                                        submitted_at, published_at, finished_at)
                values (100, 1, 100, 'test.sql', 'MYSQL', 'COMPLETED', 'SUBMIT',
                        '2026-12-19 18:00:00', '2026-12-19 18:00:01', '2026-12-19 18:00:02'),
                       (101, 1, 100, 'pending.sql', 'MYSQL', 'PENDING', 'SUBMIT',
                        '2026-12-19 18:00:00', null, null)
                """);
        jdbc.update("""
                insert into refresh_tokens (user_id, family_id, token_hash, created_at, expires_at, used_at, revoked_at)
                values (1, 'family', repeat('a', 64), '2026-12-19 18:00:00', '2027-01-18 18:00:00',
                        '2026-12-19 19:00:00', '2026-12-19 20:00:00'),
                       (1, 'family', repeat('b', 64), '2026-12-19 18:00:00', '2027-01-18 18:00:00', null, null)
                """);
        var flyway = Flyway.configure().dataSource(source).load();
        flyway.migrate();
        assertThat(time(jdbc, "select submitted_at from submission where id=100")).isEqualTo("2026-12-20T01:00:00");
        assertThat(time(jdbc, "select published_at from submission where id=100")).isEqualTo("2026-12-20T01:00:01");
        assertThat(time(jdbc, "select finished_at from submission where id=100")).isEqualTo("2026-12-20T01:00:02");
        assertThat(time(jdbc, "select finished_at from submission where id=101")).isNull();
        assertThat(time(jdbc, "select last_submit_at from contest_problem_result where contest_problem_id=100"))
                .isEqualTo("2026-12-20T01:00:00");
        assertThat(time(jdbc, "select created_at from refresh_tokens where token_hash=repeat('a',64)"))
                .isEqualTo("2026-12-20T01:00:00");
        assertThat(time(jdbc, "select expires_at from refresh_tokens where token_hash=repeat('a',64)"))
                .isEqualTo("2027-01-19T01:00:00");
        assertThat(time(jdbc, "select used_at from refresh_tokens where token_hash=repeat('a',64)"))
                .isEqualTo("2026-12-20T02:00:00");
        assertThat(time(jdbc, "select revoked_at from refresh_tokens where token_hash=repeat('a',64)"))
                .isEqualTo("2026-12-20T03:00:00");
        assertThat(time(jdbc, "select used_at from refresh_tokens where token_hash=repeat('b',64)")).isNull();
        assertThat(jdbc.queryForObject("select timestampdiff(second, created_at, expires_at) from refresh_tokens limit 1", Long.class))
                .isEqualTo(30L * 24 * 3600);
        assertThat(time(jdbc, "select start_time from contest where id=100")).isEqualTo("2026-12-20T09:00:00");
        assertThat(flyway.migrate().migrationsExecuted).isZero();
        assertThat(time(jdbc, "select submitted_at from submission where id=100")).isEqualTo("2026-12-20T01:00:00");
    }

    private LocalDateTime time(JdbcTemplate jdbc, String sql) {
        return jdbc.queryForObject(sql, LocalDateTime.class);
    }
}
