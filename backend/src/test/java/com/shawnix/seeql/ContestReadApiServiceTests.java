package com.shawnix.seeql;

import com.shawnix.seeql.dto.response.contest.ContestLeaderboardEntryResponse;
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
    private ContestProblemRepository contestProblems;
    private ContestService service;

    @BeforeEach
    void setup() {
        contests = mock(ContestRepository.class);
        participants = mock(ContestParticipantRepository.class);
        results = mock(ContestProblemResultRepository.class);
        submissions = mock(SubmissionRepository.class);
        minio = mock(MinioService.class);
        contestProblems = mock(ContestProblemRepository.class);
        service = new ContestService(contests, participants, mock(UserRepository.class),
                contestProblems, mock(ProblemService.class), submissions,
                results, minio);
    }

    @Test
    void leaderboardSortsByScoreAndIncludesRegisteredUsersWithoutScore() {
        Contest contest = Contest.builder().id(1L).mode(ContestMode.IOI).build();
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
        assertThat(rows).allSatisfy(row -> assertThat(row.getPenaltyMinutes()).isNull());
    }

    @Test
    void icpcRanksSolvedBeforePenaltyAndUsesFrozenResultsForPublicView() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime start = now.minusHours(2);
        LocalDateTime freeze = now.minusMinutes(15);
        LocalDateTime end = now.plusHours(1);
        User an = User.builder().id(11L).name("An").build();
        User binh = User.builder().id(12L).name("Binh").build();
        User chi = User.builder().id(13L).name("Chi").build();
        Contest contest = Contest.builder().id(1L).mode(ContestMode.ICPC)
                .startTime(start).endTime(end).freezeTime(freeze).build();
        when(contests.findBySlugAndDeletedAtIsNull("round")).thenReturn(Optional.of(contest));
        when(participants.findRegisteredByContestId(1L)).thenReturn(List.of(an, binh, chi).stream()
                .map(user -> ContestParticipant.builder().user(user).build()).toList());
        var beforeFreeze = List.of(
                icpcSubmission(11L, 1L, start.plusMinutes(10), Verdict.WRONG_ANSWER),
                icpcSubmission(11L, 1L, start.plusMinutes(20), Verdict.RUNTIME_ERROR),
                icpcSubmission(13L, 1L, start.plusMinutes(25), Verdict.WRONG_ANSWER),
                icpcSubmission(11L, 1L, start.plusMinutes(30), Verdict.ACCEPTED),
                icpcSubmission(12L, 1L, start.plusMinutes(40), Verdict.ACCEPTED),
                icpcSubmission(11L, 1L, start.plusMinutes(50), Verdict.WRONG_ANSWER),
                icpcSubmission(11L, 1L, start.plusMinutes(60), Verdict.ACCEPTED));
        var all = new java.util.ArrayList<>(beforeFreeze);
        all.add(icpcSubmission(11L, 2L, freeze.plusMinutes(1), Verdict.ACCEPTED));
        when(contestProblems.findByContestIdOrderByLabelAsc(1L)).thenReturn(List.of(
                ContestProblem.builder().id(1L).label("A").build(), ContestProblem.builder().id(2L).label("B").build()));
        when(submissions.findIcpcSubmissions(1L, start, end, freeze)).thenReturn(beforeFreeze);
        when(submissions.findIcpcSubmissions(1L, start, end, null)).thenReturn(all);

        var publicRows = service.getContestLeaderboard("round");
        assertThat(publicRows).extracting("userId").containsExactly(12L, 11L, 13L);
        assertThat(publicRows).extracting("penaltyMinutes").containsExactly(40L, 70L, 0L);
        assertThat(publicRows).extracting("score").containsExactly(100, 100, 0);
        var anCells = publicRows.get(1).getProblems();
        assertThat(anCells).extracting("label").containsExactly("A", "B");
        assertThat(anCells.get(0)).isEqualTo(new ContestLeaderboardEntryResponse.ProblemCell("A", true, 2, 30L, true));
        assertThat(anCells.get(1)).isEqualTo(new ContestLeaderboardEntryResponse.ProblemCell("B", false, 0, null, false));
        assertThat(publicRows.get(0).getProblems().get(0).firstSolve()).isFalse();
        assertThat(publicRows.get(2).getProblems().get(0)).isEqualTo(
                new ContestLeaderboardEntryResponse.ProblemCell("A", false, 1, null, false));

        var admin = new com.shawnix.seeql.security.UserPrincipal(99L, "admin", "", List.of("ADMIN"));
        var liveRows = service.getContestLeaderboard("round", true, admin);
        assertThat(liveRows).extracting("userId").containsExactly(11L, 12L, 13L);
        assertThat(liveRows).extracting("solvedCount").containsExactly(2, 1, 0);
        assertThat(liveRows).extracting("score").containsExactly(300, 100, 0);
        assertThat(liveRows.get(0).getPenaltyMinutes()).isEqualTo(176L);
        verifyNoInteractions(results);
    }

    @Test
    void icpcBreaksEqualPenaltyByEarlierLastAccepted() {
        LocalDateTime start = LocalDateTime.now().minusHours(3);
        LocalDateTime end = start.plusHours(5);
        User an = User.builder().id(11L).name("An").build();
        User binh = User.builder().id(12L).name("Binh").build();
        Contest contest = Contest.builder().id(1L).mode(ContestMode.ICPC).startTime(start).endTime(end).build();
        when(contests.findBySlugAndDeletedAtIsNull("round")).thenReturn(Optional.of(contest));
        when(participants.findRegisteredByContestId(1L)).thenReturn(List.of(an, binh).stream()
                .map(user -> ContestParticipant.builder().user(user).build()).toList());
        var rowsInTime = List.of(
                icpcSubmission(11L, 1L, start.plusMinutes(10), Verdict.ACCEPTED),
                icpcSubmission(12L, 1L, start.plusMinutes(30), Verdict.ACCEPTED),
                icpcSubmission(12L, 2L, start.plusMinutes(40), Verdict.ACCEPTED),
                icpcSubmission(11L, 2L, start.plusMinutes(60), Verdict.ACCEPTED));
        when(submissions.findIcpcSubmissions(1L, start, end, null)).thenReturn(rowsInTime);

        var rows = service.getContestLeaderboard("round");

        assertThat(rows).extracting("penaltyMinutes").containsExactly(70L, 70L);
        assertThat(rows).extracting("userId").containsExactly(12L, 11L);
        assertThat(rows).extracting("rank").containsExactly(1, 2);
    }

    private SubmissionRepository.IcpcSubmission icpcSubmission(
            Long userId, Long problemId, LocalDateTime submittedAt, Verdict verdict) {
        var row = mock(SubmissionRepository.IcpcSubmission.class);
        when(row.getUserId()).thenReturn(userId);
        when(row.getContestProblemId()).thenReturn(problemId);
        when(row.getSubmittedAt()).thenReturn(submittedAt);
        when(row.getVerdict()).thenReturn(verdict);
        if (verdict == Verdict.ACCEPTED) {
            lenient().when(row.getProblemPoints()).thenReturn(problemId == 1L ? 100 : 200);
        }
        return row;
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
