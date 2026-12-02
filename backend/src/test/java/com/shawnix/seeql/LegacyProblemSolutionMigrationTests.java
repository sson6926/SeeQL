package com.shawnix.seeql;

import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.FlywayException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;

import static org.assertj.core.api.Assertions.*;

@Testcontainers
class LegacyProblemSolutionMigrationTests {
    @Container
    static final MySQLContainer MYSQL = new MySQLContainer("mysql:8.4");

    private JdbcTemplate jdbc;

    @BeforeEach
    void prepareV6Database() {
        // This datasource belongs exclusively to the disposable test container.
        var source = new DriverManagerDataSource(MYSQL.getJdbcUrl(), MYSQL.getUsername(), MYSQL.getPassword());
        var previous = Flyway.configure().dataSource(source).cleanDisabled(false).target("6").load();
        previous.clean();
        previous.migrate();
        jdbc = new JdbcTemplate(source);
        jdbc.update("""
                INSERT INTO problem (id, title, slug, question_type, difficulty, status,
                                     time_limit_ms, created_by, solution_query_key)
                VALUES (10, 'Legacy', 'legacy', 'QUERY', 'EASY', 'DRAFT', 1000, 1, 'old.sql')
                """);
    }

    @Test
    void backfillsEmptyMysqlSolutionWithoutChangingOtherDialects() {
        dialect("MYSQL", "");
        dialect("MSSQL", "mssql.sql");
        migrate();
        assertThat(solution("MYSQL")).isEqualTo("old.sql");
        assertThat(solution("MSSQL")).isEqualTo("mssql.sql");
        assertLegacyColumnRemoved();
    }

    @Test
    void removesColumnWhenMysqlSolutionAlreadyMatches() {
        dialect("MYSQL", "old.sql");
        migrate();
        assertThat(solution("MYSQL")).isEqualTo("old.sql");
        assertLegacyColumnRemoved();
    }

    @Test
    void allowsProblemsWithoutLegacySolutionOrDialect() {
        jdbc.update("UPDATE problem SET solution_query_key = NULL WHERE id = 10");
        migrate();
        assertLegacyColumnRemoved();
    }

    @Test
    void rejectsMissingMysqlConfigurationEvenWhenAnotherDialectExists() {
        dialect("MSSQL", "mssql.sql");
        assertThatThrownBy(this::migrate).isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("chk_legacy_solution_requires_manual_review");
        assertThat(jdbc.queryForObject("SELECT solution_query_key FROM problem WHERE id = 10", String.class))
                .isEqualTo("old.sql");
        assertThat(solution("MSSQL")).isEqualTo("mssql.sql");
    }

    @Test
    void rejectsConflictsUsingCaseSensitiveKeyComparisonIncludingDeletedProblems() {
        dialect("MYSQL", "OLD.sql");
        jdbc.update("UPDATE problem SET deleted_at = CURRENT_TIMESTAMP WHERE id = 10");
        assertThatThrownBy(this::migrate).isInstanceOf(FlywayException.class)
                .hasStackTraceContaining("chk_legacy_solution_requires_manual_review");
        assertThat(solution("MYSQL")).isEqualTo("OLD.sql");
        assertThat(jdbc.queryForObject("SELECT solution_query_key FROM problem WHERE id = 10", String.class))
                .isEqualTo("old.sql");
    }

    private void dialect(String dialect, String key) {
        jdbc.update("""
                INSERT INTO problem_dialect (problem_id, dialect, schema_content_key, solution_query_key)
                VALUES (10, ?, 'schema.sql', ?)
                """, dialect, key);
    }

    private String solution(String dialect) {
        return jdbc.queryForObject("SELECT solution_query_key FROM problem_dialect WHERE problem_id = 10 AND dialect = ?",
                String.class, dialect);
    }

    private void migrate() {
        Flyway.configure().dataSource(MYSQL.getJdbcUrl(), MYSQL.getUsername(), MYSQL.getPassword()).load().migrate();
    }

    private void assertLegacyColumnRemoved() {
        assertThat(jdbc.queryForObject("""
                SELECT COUNT(*) FROM information_schema.columns
                WHERE table_schema = DATABASE() AND table_name = 'problem' AND column_name = 'solution_query_key'
                """, Integer.class)).isZero();
    }
}
