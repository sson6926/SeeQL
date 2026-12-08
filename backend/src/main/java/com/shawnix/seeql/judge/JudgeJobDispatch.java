package com.shawnix.seeql.judge;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(name = "app.judge.enabled", havingValue = "true", matchIfMissing = true)
public class JudgeJobDispatch {
    private final ConfirmedPublisher publisher;
    private final JudgeJobDispatchState state;
    private final com.shawnix.seeql.repository.SubmissionRepository submissions;
    private final JudgeMetrics metrics;

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    @Async("rabbitPublishExecutor")
    public void afterCommit(JudgeJobDispatchEvent event) {
        metrics.received(event.routingKey());
        dispatch(event);
    }

    @EventListener(ApplicationReadyEvent.class)
    public void recoverUnpublishedJobs() {
        for (var submission : submissions.findUnpublishedJudgeJobs()) {
            String kind = submission.getKind() == com.shawnix.seeql.enums.SubmissionKind.RUN ? "run" : "submit";
            String routingKey = kind + "." + submission.getDialect().name().toLowerCase();
            dispatch(new JudgeJobDispatchEvent(submission.getId(), routingKey, submission.getJudgeJobPayload()));
        }
    }

    private void dispatch(JudgeJobDispatchEvent event) {
        for (int attempt = 1; attempt <= 3; attempt++) {
            try {
                publisher.publishJob(event.routingKey(), event.payloadJson());
                state.markPublished(event.submissionId());
                return;
            } catch (Exception exception) {
                if (exception instanceof InterruptedException) Thread.currentThread().interrupt();
                metrics.publishFailure(event.routingKey());
                log.warn("Judge job publish attempt {} failed for submission {}", attempt, event.submissionId(), exception);
            }
        }
        state.markPublishFailed(event.submissionId());
    }
}
