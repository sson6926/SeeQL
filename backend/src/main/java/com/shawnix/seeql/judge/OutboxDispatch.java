package com.shawnix.seeql.judge;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.repository.JudgeOutboxRepository;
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
                markSubmissionAsFailed(outboxEvent.getSubmission());
            }
        }

        return true;
    }

    public static void markSubmissionAsFailed(Submission submission) {
        submission.setStatus(SubmissionStatus.FAILED);
        submission.setVerdict(null);
        submission.setErrorMessage(null);
        submission.setFinishedAt(LocalDateTime.now(ZoneOffset.UTC));
    }
}
