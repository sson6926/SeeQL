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

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.*;

class JudgeResultCacheTests {
    private final SubmissionRepository submissions = mock(SubmissionRepository.class);
    private final SubmissionResultCache cache = mock(SubmissionResultCache.class);
    private final com.shawnix.seeql.repository.ContestProblemResultRepository contestProblemResults = mock(com.shawnix.seeql.repository.ContestProblemResultRepository.class);
    private final JudgeResultService service = new JudgeResultService(submissions, cache, contestProblemResults,
            org.mockito.Mockito.mock(com.shawnix.seeql.judge.JudgeMetrics.class));

    @Test
    void finalResultSchedulesCacheEntryWithWorkerCases() {
        Submission submission = Submission.builder()
                .id(42L)
                .user(User.builder().id(7L).build())
                .problem(Problem.builder().id(3L).build())
                .kind(SubmissionKind.RUN)
                .status(SubmissionStatus.PENDING)
                .sqlQueryKey("judge/submissions/42/query.sql")
                .totalCount(1)
                .build();
        when(submissions.findByIdForUpdate(42L)).thenReturn(Optional.of(submission));

        var cases = List.of(new JudgeMessages.Case(1L, Verdict.ACCEPTED, 15L,
                null, null, null));
        service.apply(new JudgeMessages.Result(42L, SubmissionStatus.COMPLETED,
                Verdict.ACCEPTED, 15L, 1, 1, null, cases));
        assertThat(submission.getStatus()).isEqualTo(SubmissionStatus.COMPLETED);
        verify(cache).putAfterCommit(argThat(response -> response.status() == SubmissionStatus.COMPLETED
                && response.verdict() == Verdict.ACCEPTED
                && response.cases().equals(cases)));
    }
}
