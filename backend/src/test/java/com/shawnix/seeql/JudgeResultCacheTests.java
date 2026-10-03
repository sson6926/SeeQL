package com.shawnix.seeql;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.judge.JudgeMessages;
import com.shawnix.seeql.judge.JudgeResultService;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import org.junit.jupiter.api.Test;

import java.time.Instant;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.*;

class JudgeResultCacheTests {
    private final SubmissionRepository submissions = mock(SubmissionRepository.class);
    private final SubmissionResultCache cache = mock(SubmissionResultCache.class);
    private final JudgeResultService service = new JudgeResultService(submissions, cache);

    @Test
    void runningAndFinalResultsScheduleFreshCacheEntries() {
        Submission submission = Submission.builder()
                .id(42L)
                .user(User.builder().id(7L).build())
                .problem(Problem.builder().id(3L).build())
                .kind(SubmissionKind.SUBMIT)
                .status(SubmissionStatus.PENDING)
                .sqlQueryKey("judge/submissions/42/query.sql")
                .totalCount(1)
                .build();
        when(submissions.findByIdForUpdate(42L)).thenReturn(Optional.of(submission));

        service.apply(new JudgeMessages.Result(SubmissionKind.SUBMIT, 42L,
                SubmissionStatus.RUNNING, null, null, null, null, null, null,
                null, null, null, Instant.now()));
        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.RUNNING);
        verify(cache).putAfterCommit(argThat(response -> response.status() == SubmissionStatus.RUNNING));

        service.apply(new JudgeMessages.Result(SubmissionKind.SUBMIT, 42L,
                SubmissionStatus.COMPLETED, Verdict.ACCEPTED, 15L, 1, 1, null, null,
                null, null, null, Instant.now()));
        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.COMPLETED);
        verify(cache).putAfterCommit(argThat(response -> response.status() == SubmissionStatus.COMPLETED
                && response.verdict() == Verdict.ACCEPTED), isNull());
    }
}
