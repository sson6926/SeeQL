package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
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

@Component
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(name = "app.judge.enabled", havingValue = "true", matchIfMissing = true)
public class JudgeMaintenance {
    private final SubmissionRepository submissionRepository;
    private final JudgeStorage judgeStorage;
    private final SubmissionResultCache submissionResultCache;
    private final org.springframework.transaction.PlatformTransactionManager transactionManager;
    private final JudgeMetrics metrics;

    @Value("${app.judge.stale-minutes:15}")
    private long staleMinutes;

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
                submission.setStatus(com.shawnix.seeql.enums.SubmissionStatus.INTERNAL_SERVER_ERROR);
                submission.setVerdict(null);
                submission.setErrorMessage("Judge did not finish before the timeout");
                submission.setFinishedAt(LocalDateTime.now(ZoneOffset.UTC));
                metrics.completedAfterCommit(submission);
                submissionResultCache.putAfterCommit(SubmissionResponse.from(submission, null));
            }
        });
    }

    // Clean up judge objects that no submission references.
    @Scheduled(fixedDelay = 3600000, initialDelay = 60000)
    public void removeOrphanedObjects() {
        judgeStorage.deleteOrphanedObjects(
                Instant.now().minus(Duration.ofDays(1)),
                submissionRepository::existsBySqlQueryKey
        );
    }
}
