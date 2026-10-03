package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.repository.JudgeOutboxRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
@RequiredArgsConstructor
@Slf4j
public class OutboxDispatch {
    private final JudgeOutboxRepository judgeOutboxRepository;
    private final ConfirmedPublisher confirmedPublisher;
    private final SubmissionResultCache submissionResultCache;

    @Transactional
    public boolean dispatchNextPendingEvent() {
        LocalDateTime currentTime = LocalDateTime.now(ZoneOffset.UTC);
        var pendingOutboxEvent = judgeOutboxRepository.findNextUnpublishedForUpdate(currentTime);
        if (pendingOutboxEvent.isEmpty()) {
            return false;
        }

        var outboxEvent = pendingOutboxEvent.get();
        outboxEvent.setAttemptCount(outboxEvent.getAttemptCount() + 1);
        try {
            confirmedPublisher.publishJob(outboxEvent.getRoutingKey(), outboxEvent.getPayloadJson());
            outboxEvent.setPublishedAt(currentTime);
            outboxEvent.setLastError(null);
        } catch (Exception exception) {
            if (exception instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }

            log.warn(
                    "Outbox {} publish attempt {} failed",
                    outboxEvent.getId(),
                    outboxEvent.getAttemptCount(),
                    exception
            );
            outboxEvent.setLastError("Broker publish failed: " + exception.getClass().getSimpleName());
            outboxEvent.setNextAttemptAt(currentTime.plusSeconds(
                    Math.min(60, 1L << Math.min(6, outboxEvent.getAttemptCount()))
            ));
            if (outboxEvent.getAttemptCount() >= 10) {
                markSubmissionAsFailed(
                        outboxEvent.getSubmission(),
                        "PUBLISH_FAILED",
                        "Unable to queue judging job"
                );
                submissionResultCache.putAfterCommit(
                        SubmissionResponse.from(outboxEvent.getSubmission(), null));
            }
        }

        return true;
    }

    public static void markSubmissionAsFailed(
            Submission submission,
            String failureCode,
            String failureMessage
    ) {
        submission.setStatus(SubmissionStatus.FAILED);
        submission.setVerdict(null);
        submission.setFailureCode(failureCode);
        submission.setErrorMessage(failureMessage);
        submission.setFinishedAt(LocalDateTime.now(ZoneOffset.UTC));
    }
}
