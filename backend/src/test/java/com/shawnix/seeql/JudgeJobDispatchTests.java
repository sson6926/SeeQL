package com.shawnix.seeql;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.judge.ConfirmedPublisher;
import com.shawnix.seeql.judge.JudgeJobDispatch;
import com.shawnix.seeql.judge.JudgeJobDispatchEvent;
import com.shawnix.seeql.judge.JudgeJobDispatchState;
import com.shawnix.seeql.repository.SubmissionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class JudgeJobDispatchTests {
    @Mock ConfirmedPublisher publisher;
    @Mock JudgeJobDispatchState state;
    @Mock SubmissionRepository submissions;
    @Mock com.shawnix.seeql.judge.JudgeMetrics metrics;
    @InjectMocks JudgeJobDispatch dispatch;

    @Test
    void publishesAndMarksPublishedWhenBrokerConfirms() throws Exception {
        var event = new JudgeJobDispatchEvent(21L, "run.mysql", "{\"submissionId\":21}");

        dispatch.afterCommit(event);

        verify(publisher).publishJob("run.mysql", event.payloadJson());
        verify(state).markPublished(21L);
        verify(state, never()).markPublishFailed(anyLong());
    }

    @Test
    void retriesPublishUpToThreeTimesThenMarksFailed() throws Exception {
        var event = new JudgeJobDispatchEvent(22L, "submit.postgresql", "{\"submissionId\":22}");
        doThrow(new IllegalStateException("broker unavailable"))
                .when(publisher).publishJob(event.routingKey(), event.payloadJson());

        dispatch.afterCommit(event);

        verify(publisher, times(3)).publishJob(event.routingKey(), event.payloadJson());
        verify(state).markPublishFailed(22L);
        verify(state, never()).markPublished(anyLong());
    }

    @Test
    void startupRecoveryReconstructsRoutingKeyAndDispatchesSavedPayload() throws Exception {
        Submission submission = mock(Submission.class);
        when(submission.getId()).thenReturn(23L);
        when(submission.getKind()).thenReturn(SubmissionKind.RUN);
        when(submission.getDialect()).thenReturn(SqlDialect.MYSQL);
        when(submission.getJudgeJobPayload()).thenReturn("{\"submissionId\":23}");
        when(submissions.findUnpublishedJudgeJobs()).thenReturn(List.of(submission));

        dispatch.recoverUnpublishedJobs();

        verify(publisher).publishJob("run.mysql", "{\"submissionId\":23}");
        verify(state).markPublished(23L);
    }
}
