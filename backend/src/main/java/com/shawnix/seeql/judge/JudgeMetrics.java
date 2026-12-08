package com.shawnix.seeql.judge;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionStatus;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.Duration;
import java.util.Locale;

@Component
@RequiredArgsConstructor
public class JudgeMetrics {
    private final MeterRegistry registry;

    public void received(String routingKey) {
        countByRoute("seeql.judge.received", routingKey);
    }

    public void publishFailure(String routingKey) {
        countByRoute("seeql.judge.publish.failures", routingKey);
    }

    private void countByRoute(String metric, String routingKey) {
        String[] route = routingKey.split("\\.", 2);
        registry.counter(metric, "kind", route[0], "dialect", route[1]).increment();
    }

    public void resultFailure(String reason) {
        registry.counter("seeql.judge.result.processing.failures", "reason", reason).increment();
    }

    public void completedAfterCommit(Submission submission) {
        String kind = submission.getKind().name().toLowerCase(Locale.ROOT);
        String dialect = submission.getDialect().name().toLowerCase(Locale.ROOT);
        String outcome = submission.getStatus() == SubmissionStatus.COMPLETED ? "judged" : "system_error";
        String verdict = submission.getVerdict() == null ? "none" : submission.getVerdict().name();
        Duration elapsed = Duration.between(submission.getSubmittedAt(), submission.getFinishedAt());

        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                registry.counter("seeql.judge.completed", "kind", kind, "dialect", dialect,
                        "outcome", outcome, "verdict", verdict).increment();
                Timer.builder("seeql.judge.end.to.end.duration")
                        .tags("kind", kind, "dialect", dialect, "outcome", outcome)
                        .serviceLevelObjectives(Duration.ofSeconds(1), Duration.ofSeconds(3),
                                Duration.ofSeconds(5), Duration.ofSeconds(10), Duration.ofSeconds(30),
                                Duration.ofSeconds(60), Duration.ofSeconds(120), Duration.ofMinutes(5),
                                Duration.ofMinutes(15))
                        .register(registry)
                        .record(elapsed);
            }
        });
    }
}
