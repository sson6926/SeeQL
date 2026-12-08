package com.shawnix.seeql.judge;

import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.MultiGauge;
import io.micrometer.core.instrument.Tags;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(name = "app.monitoring.judge-backlog", havingValue = "true")
public class JudgeBacklogMetrics {
    private final JdbcTemplate jdbc;
    private final MultiGauge pending;
    private final MultiGauge oldest;

    public JudgeBacklogMetrics(JdbcTemplate jdbc, MeterRegistry registry) {
        this.jdbc = jdbc;
        pending = MultiGauge.builder("seeql.judge.pending.submissions").register(registry);
        oldest = MultiGauge.builder("seeql.judge.oldest.pending.age").baseUnit("seconds").register(registry);
    }

    @Scheduled(fixedDelay = 15000)
    public void refresh() {
        var backlog = jdbc.query("""
                SELECT LOWER(kind) AS kind, LOWER(dialect) AS dialect,
                       IF(published_at IS NULL, 'unpublished', 'published') AS stage,
                       COUNT(*) AS pending_count,
                       GREATEST(0, TIMESTAMPDIFF(SECOND, MIN(submitted_at), UTC_TIMESTAMP())) AS age
                FROM submission
                WHERE status IN ('PENDING', 'RUNNING')
                GROUP BY kind, dialect, stage
                """, (rs, index) -> new Backlog(
                Tags.of("kind", rs.getString("kind"), "dialect", rs.getString("dialect"),
                        "stage", rs.getString("stage")), rs.getLong("pending_count"), rs.getLong("age")));
        pending.register(backlog.stream().map(row -> MultiGauge.Row.of(row.tags(), row.count())).toList(), true);
        oldest.register(backlog.stream().map(row -> MultiGauge.Row.of(row.tags(), row.age())).toList(), true);
    }

    private record Backlog(Tags tags, long count, long age) {}
}
