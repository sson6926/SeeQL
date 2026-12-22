package com.shawnix.seeql;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.SubmissionResultCache;
import com.shawnix.seeql.service.SubmissionService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SubmissionServiceCacheTests {
    @Mock SubmissionRepository submissions;
    @Mock SubmissionResultCache cache;
    @InjectMocks SubmissionService service;

    private final UserPrincipal owner = new UserPrincipal(7L, "owner", "", List.of("USER"));

    @Test
    void cacheHitSkipsDatabaseButStillChecksOwnerAndKind() {
        SubmissionResponse response = new SubmissionResponse(42L, 7L, null, 3L, null, null, SubmissionKind.RUN,
                null, SubmissionStatus.RUNNING, null, null, null, null, null, null,
                null, null, "select 1");
        when(cache.get(42L)).thenReturn(response);

        assertThat(service.get(42L, SubmissionKind.RUN, owner)).isSameAs(response);
        assertThatThrownBy(() -> service.get(42L, SubmissionKind.SUBMIT, owner))
                .isInstanceOf(AppException.class);
        assertThatThrownBy(() -> service.get(42L, SubmissionKind.RUN,
                new UserPrincipal(8L, "other", "", List.of("USER"))))
                .isInstanceOf(AppException.class);
        verifyNoInteractions(submissions);
    }

    @Test
    void cacheMissReadsDatabaseAndWarmsCache() {
        User user = mock(User.class);
        Problem problem = mock(Problem.class);
        Submission submission = mock(Submission.class);
        when(user.getId()).thenReturn(7L);
        when(problem.getId()).thenReturn(3L);
        when(submission.getUser()).thenReturn(user);
        when(submission.getProblem()).thenReturn(problem);
        when(submission.getId()).thenReturn(42L);
        when(submission.getKind()).thenReturn(SubmissionKind.SUBMIT);
        when(submission.getStatus()).thenReturn(SubmissionStatus.PENDING);
        when(submissions.findById(42L)).thenReturn(Optional.of(submission));

        SubmissionResponse response = service.get(42L, SubmissionKind.SUBMIT, owner);

        assertThat(response.status()).isEqualTo(SubmissionStatus.PENDING);
        verify(cache).put(response);
    }
}
