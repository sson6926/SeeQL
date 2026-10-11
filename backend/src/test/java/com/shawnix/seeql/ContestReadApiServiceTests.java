package com.shawnix.seeql;

import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import com.shawnix.seeql.service.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

class ContestReadApiServiceTests {
    private ContestRepository contests;
    private ContestParticipantRepository participants;
    private ContestProblemResultRepository results;
    private SubmissionRepository submissions;
    private MinioService minio;
    private ContestService service;

    @BeforeEach
    void setup() {
        contests = mock(ContestRepository.class);
        participants = mock(ContestParticipantRepository.class);
        results = mock(ContestProblemResultRepository.class);
        submissions = mock(SubmissionRepository.class);
        minio = mock(MinioService.class);
        service = new ContestService(contests, participants, mock(UserRepository.class),
                mock(ContestProblemRepository.class), mock(ProblemService.class), submissions,
                results, minio);
    }

    @Test
    void leaderboardSortsByScoreAndIncludesRegisteredUsersWithoutScore() {
        Contest contest = Contest.builder().id(1L).build();
        User alice = User.builder().id(11L).name("Alice").build();
        User bob = User.builder().id(12L).name("Bob").build();
        when(contests.findBySlugAndDeletedAtIsNull("round")).thenReturn(Optional.of(contest));
        when(participants.findRegisteredByContestId(1L)).thenReturn(List.of(
                ContestParticipant.builder().user(alice).build(), ContestParticipant.builder().user(bob).build()));
        when(results.findByContestId(1L)).thenReturn(List.of(ContestProblemResult.builder().user(alice)
                .bestScore(100).accepted(true).lastSubmitAt(LocalDateTime.now()).build()));

        var rows = service.getContestLeaderboard("round");

        assertThat(rows).extracting("userId").containsExactly(11L, 12L);
        assertThat(rows).extracting("score").containsExactly(100, 0);
        assertThat(rows).extracting("rank").containsExactly(1, 2);
    }

    @Test
    void submissionFeedFiltersToCurrentUserWhenMeIsTrueAndContainsNoSql() {
        Contest contest = Contest.builder().id(1L).build();
        User user = User.builder().id(7L).name("Owner").build();
        Problem problem = Problem.builder().id(2L).title("Query").build();
        ContestProblem cp = ContestProblem.builder().label("A").problem(problem).build();
        Submission submission = Submission.builder().id(9L).user(user).problem(problem).contestProblem(cp)
                .kind(SubmissionKind.SUBMIT).sqlQueryKey("private/query.sql").status(SubmissionStatus.COMPLETED)
                .verdict(Verdict.ACCEPTED).submittedAt(LocalDateTime.now()).build();
        when(contests.findBySlugAndDeletedAtIsNull("round")).thenReturn(Optional.of(contest));
        when(submissions.findContestSubmissions(1L, 7L, PageRequest.of(0, 10)))
                .thenReturn(new PageImpl<>(List.of(submission), PageRequest.of(0, 10), 1));

        var response = service.getContestSubmissions("round", true, 7L, PageRequest.of(0, 10));

        assertThat(response.getContent()).hasSize(1);
        assertThat(response.getContent().get(0).getVerdict()).isEqualTo(Verdict.ACCEPTED);
        verify(submissions).findContestSubmissions(1L, 7L, PageRequest.of(0, 10));
        verifyNoInteractions(minio);
    }

    @Test
    void mySubmissionFeedRequiresAuthentication() {
        assertThatThrownBy(() -> service.getContestSubmissions("round", true, null, PageRequest.of(0, 10)))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.UNAUTHORIZED);
        verifyNoInteractions(contests, submissions);
    }

    @Test
    void detailReturnsSqlOnlyToSubmissionOwner() {
        Submission submission = sampleSubmission();
        when(submissions.findContestSubmission("round", 9L)).thenReturn(Optional.of(submission));
        when(minio.readText("private/query.sql")).thenReturn("select 1");

        var ownerView = service.getContestSubmission("round", 9L, 7L);
        var publicView = service.getContestSubmission("round", 9L, 8L);

        assertThat(ownerView.getSql()).isEqualTo("select 1");
        assertThat(publicView.getSql()).isNull();
        verify(minio, times(1)).readText("private/query.sql");
    }

    @Test
    void detailReturnsNotFoundWhenSubmissionDoesNotBelongToContest() {
        when(submissions.findContestSubmission("round", 404L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.getContestSubmission("round", 404L, 7L))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.SUBMISSION_NOT_FOUND);
    }

    private Submission sampleSubmission() {
        User user = User.builder().id(7L).name("Owner").build();
        ContestProblem cp = ContestProblem.builder().label("A").build();
        return Submission.builder().id(9L).user(user).problem(Problem.builder().id(2L).build()).contestProblem(cp)
                .kind(SubmissionKind.SUBMIT).sqlQueryKey("private/query.sql").status(SubmissionStatus.COMPLETED)
                .verdict(Verdict.ACCEPTED).build();
    }
}
