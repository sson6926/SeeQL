package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.entity.Submission;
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
import java.util.List;
import java.util.ArrayList;

@Component
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(name = "app.judge.enabled", havingValue = "true", matchIfMissing = true)
public class JudgeMaintenance {
    private final OutboxDispatch outboxDispatch;
    private final SubmissionRepository submissionRepository;
    private final JudgeStorage judgeStorage;
    private final SubmissionResultCache submissionResultCache;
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

    // Tìm các bản ghi submit quá 15p chưa hoàn thành thì sẽ update là fail
    @Scheduled(fixedDelay = 60000)
    public void failStaleSubmissions() {
        LocalDateTime staleBefore = LocalDateTime.now(ZoneOffset.UTC).minusMinutes(staleMinutes);
        List<Long> staleIds = submissionRepository.findStaleSubmissionIds(staleBefore);
        if (staleIds.isEmpty()) {
            return;
        }

        new TransactionTemplate(transactionManager).executeWithoutResult(ignoredTransactionStatus -> {
            for (var submission : submissionRepository.findAllByIdForUpdate(staleIds)) {
                // A judge result may have completed after the ID query but before this lock.
                if (submission.isTerminal()) {
                    continue;
                }
                OutboxDispatch.markSubmissionAsFailed(
                        submission,
                        "JUDGE_DEADLINE_EXCEEDED",
                        "Judging could not complete before the job deadline"
                );
                submissionResultCache.putAfterCommit(SubmissionResponse.from(submission, null));
            }
        });
    }

    // Xóa bản ghi run, nó dọn các object phục vụ chấm bài không còn submission tham chiếu, với ngưỡng tuổi 1 ngày.
    @Scheduled(fixedDelay = 3600000, initialDelay = 60000)
    public void removeExpiredRunsAndOrphanedObjects() {
        LocalDateTime retentionCutoff = LocalDateTime.now(ZoneOffset.UTC).minusDays(runRetentionDays);
        List<Long> expiredIds = submissionRepository.findExpiredRunSubmissionIds(retentionCutoff);
        if (!expiredIds.isEmpty()) {
            new TransactionTemplate(transactionManager).executeWithoutResult(ignoredTransactionStatus -> {
                List<Submission> expiredRuns = new ArrayList<>();
                for (var submission : submissionRepository.findAllByIdForUpdate(expiredIds)) {
                    if (submission.getKind() != SubmissionKind.RUN || !submission.isTerminal()
                            || submission.getFinishedAt() == null
                            || !submission.getFinishedAt().isBefore(retentionCutoff)) {
                        continue;
                    }
                    expiredRuns.add(submission);
                }
                if (!expiredRuns.isEmpty()) {
                    // The database cascades this delete to judge_outbox.
                    submissionRepository.deleteAllInBatch(expiredRuns);
                }
                for (var submission : expiredRuns) {
                    submissionResultCache.evictAfterCommit(submission.getId());
                }
            });
        }

        judgeStorage.deleteOrphanedObjects(
                Instant.now().minus(Duration.ofDays(1)),
                submissionRepository::existsBySqlQueryKey
        );
    }
}
