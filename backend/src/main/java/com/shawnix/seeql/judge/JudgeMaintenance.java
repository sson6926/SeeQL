package com.shawnix.seeql.judge;

import com.shawnix.seeql.repository.SubmissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Component
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(name = "app.judge.enabled", havingValue = "true", matchIfMissing = true)
public class JudgeMaintenance {
    private final OutboxDispatch outboxDispatch;
    private final SubmissionRepository submissionRepository;
    private final JudgeStorage judgeStorage;
    private final org.springframework.transaction.PlatformTransactionManager transactionManager;

    @Value("${app.judge.stale-minutes:15}")
    private long staleMinutes;

    @Value("${app.judge.run-retention-days:14}")
    private long runRetentionDays;

    @Scheduled(fixedDelayString = "${app.judge.outbox-delay-ms:1000}")
    public void publishPendingOutboxEvents() {
        for (int processedEventCount = 0;
             processedEventCount < 20 && outboxDispatch.dispatchNextPendingEvent();
             processedEventCount++) {
            // Process a bounded batch per scheduled invocation.
        }
    }

    @Scheduled(fixedDelay = 60000)
    public void failStaleSubmissions() {
        LocalDateTime staleBefore = LocalDateTime.now(ZoneOffset.UTC).minusMinutes(staleMinutes);
        for (Long submissionId : submissionRepository.findStaleSubmissionIds(staleBefore)) {
            new TransactionTemplate(transactionManager).executeWithoutResult(ignoredTransactionStatus ->
                    submissionRepository.findByIdForUpdate(submissionId)
                            .filter(submission -> !submission.isTerminal())
                            .ifPresent(submission -> OutboxDispatch.markSubmissionAsFailed(
                                    submission,
                                    "JUDGE_DEADLINE_EXCEEDED",
                                    "Judging could not complete before the job deadline"
                            ))
            );
        }
    }

    @Scheduled(fixedDelay = 3600000, initialDelay = 60000)
    public void removeExpiredRunsAndOrphanedObjects() {
        LocalDateTime retentionCutoff = LocalDateTime.now(ZoneOffset.UTC).minusDays(runRetentionDays);
        for (Long submissionId : submissionRepository.findExpiredRunSubmissionIds(retentionCutoff)) {
            new TransactionTemplate(transactionManager).executeWithoutResult(ignoredTransactionStatus ->
                    submissionRepository.findByIdForUpdate(submissionId).ifPresent(submission -> {
                    // Delete DB first. Orphan sweep below handles blobs after commit, including failed deletions.
                    submissionRepository.delete(submission);
                    })
            );
        }

        judgeStorage.deleteOrphanedObjects(
                Instant.now().minus(Duration.ofDays(1)),
                submissionRepository::existsBySqlQueryKey
        );
    }
}
