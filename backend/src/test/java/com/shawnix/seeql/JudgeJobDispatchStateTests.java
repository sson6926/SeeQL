package com.shawnix.seeql;

import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.judge.JudgeJobDispatchState;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.*;

class JudgeJobDispatchStateTests {
    private final SubmissionRepository submissions = mock(SubmissionRepository.class);
    private final SubmissionResultCache cache = mock(SubmissionResultCache.class);
    private final JudgeJobDispatchState state = new JudgeJobDispatchState(submissions, cache,
            org.mockito.Mockito.mock(com.shawnix.seeql.judge.JudgeMetrics.class));

    @Test
    void marksPendingSubmissionAsPublished() {
        Submission submission = submission(31L, SubmissionStatus.PENDING);
        when(submissions.findByIdForUpdate(31L)).thenReturn(Optional.of(submission));

        state.markPublished(31L);

        assertThat(submission.getPublishedAt()).isNotNull();
        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.PENDING);
        verifyNoInteractions(cache);
    }

    @Test
    void publishFailureMarksInternalServerErrorAndUpdatesCache() {
        Submission submission = submission(32L, SubmissionStatus.PENDING);
        when(submissions.findByIdForUpdate(32L)).thenReturn(Optional.of(submission));

        state.markPublishFailed(32L);

        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.INTERNAL_SERVER_ERROR);
        assertThat(submission.getFinishedAt()).isNotNull();
        assertThat(submission.getErrorMessage()).contains("3 attempts");
        verify(cache).putAfterCommit(argThat(response -> response.id().equals(32L)
                && response.status() == SubmissionStatus.INTERNAL_SERVER_ERROR));
    }

    @Test
    void doesNotOverwriteAlreadyTerminalSubmission() {
        Submission submission = submission(33L, SubmissionStatus.COMPLETED);
        when(submissions.findByIdForUpdate(33L)).thenReturn(Optional.of(submission));

        state.markPublishFailed(33L);

        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.COMPLETED);
        verifyNoInteractions(cache);
    }

    private Submission submission(Long id, SubmissionStatus status) {
        return Submission.builder()
                .id(id)
                .user(User.builder().id(7L).build())
                .problem(Problem.builder().id(9L).build())
                .kind(SubmissionKind.RUN)
                .dialect(SqlDialect.MYSQL)
                .status(status)
                .sqlQueryKey("judge/runs/" + id + "/query.sql")
                .build();
    }
}
