package com.shawnix.seeql;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.judge.JudgeMaintenance;
import com.shawnix.seeql.judge.JudgeStorage;
import com.shawnix.seeql.judge.OutboxDispatch;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.SimpleTransactionStatus;

import java.util.List;
import java.time.LocalDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class JudgeMaintenanceTests {
    @Mock OutboxDispatch outboxDispatch;
    @Mock SubmissionRepository submissions;
    @Mock JudgeStorage storage;
    @Mock SubmissionResultCache cache;
    @Mock PlatformTransactionManager transactionManager;
    @InjectMocks JudgeMaintenance maintenance;

    @Test
    void staleBatchUsesOneTransactionAndSkipsAlreadyFinishedSubmissions() {
        Submission stale = mock(Submission.class);
        Submission finished = mock(Submission.class);
        User owner = mock(User.class);
        Problem problem = mock(Problem.class);
        when(stale.getId()).thenReturn(1L);
        when(stale.getStatus()).thenReturn(SubmissionStatus.FAILED);
        when(stale.getUser()).thenReturn(owner);
        when(stale.getProblem()).thenReturn(problem);
        when(finished.isTerminal()).thenReturn(true);
        when(submissions.findStaleSubmissionIds(any())).thenReturn(List.of(1L, 2L));
        when(submissions.findAllByIdForUpdate(List.of(1L, 2L))).thenReturn(List.of(stale, finished));
        when(transactionManager.getTransaction(any())).thenReturn(new SimpleTransactionStatus());

        maintenance.failStaleSubmissions();

        verify(transactionManager, times(1)).commit(any());
        verify(stale).setStatus(SubmissionStatus.FAILED);
        verify(cache).putAfterCommit(argThat(response -> response.id().equals(1L)
                && response.status() == SubmissionStatus.FAILED));
        verify(finished, never()).setStatus(any());
    }

    @Test
    void expiredRunBatchUsesOneTransactionAndSweepsObjectsAfterCommit() {
        Submission expired = mock(Submission.class);
        Submission active = mock(Submission.class);
        when(expired.getId()).thenReturn(1L);
        when(expired.getKind()).thenReturn(SubmissionKind.RUN);
        when(expired.isTerminal()).thenReturn(true);
        when(expired.getFinishedAt()).thenReturn(LocalDateTime.of(2000, 1, 1, 0, 0));
        when(active.getKind()).thenReturn(SubmissionKind.RUN);
        when(submissions.findExpiredRunSubmissionIds(any())).thenReturn(List.of(1L, 2L));
        when(submissions.findAllByIdForUpdate(List.of(1L, 2L))).thenReturn(List.of(expired, active));
        when(transactionManager.getTransaction(any())).thenReturn(new SimpleTransactionStatus());

        maintenance.removeExpiredRunsAndOrphanedObjects();

        verify(transactionManager, times(1)).commit(any());
        verify(submissions).deleteAllInBatch(List.of(expired));
        verify(submissions, never()).delete(active);
        verify(cache).evictAfterCommit(1L);
        verify(storage).deleteOrphanedObjects(any(), any());
    }
}
