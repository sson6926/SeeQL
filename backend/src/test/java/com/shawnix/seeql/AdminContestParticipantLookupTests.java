package com.shawnix.seeql;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.AdminContestService;
import com.shawnix.seeql.service.ContestClock;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

class AdminContestParticipantLookupTests {
    private final UserPrincipal admin = new UserPrincipal(1L, "admin", "", List.of("ADMIN"));
    private final UserPrincipal otherTeacher = new UserPrincipal(9L, "teacher", "", List.of("TEACHER"));
    private ContestRepository contests;
    private ContestParticipantRepository participants;
    private AdminContestService service;

    @BeforeEach
    void setup() {
        contests = mock(ContestRepository.class);
        participants = mock(ContestParticipantRepository.class);
        service = new AdminContestService(contests, mock(ContestProblemRepository.class), participants,
                mock(UserRepository.class), mock(ProblemRepository.class), mock(SubmissionRepository.class),
                new ContestClock("Asia/Ho_Chi_Minh"));
        Contest contest = Contest.builder().id(3L).createdBy(User.builder().id(2L).build()).build();
        when(contests.findByIdAndDeletedAtIsNull(3L)).thenReturn(Optional.of(contest));
        when(contests.existsById(3L)).thenReturn(true);
    }

    @Test
    void returnsParticipantWithStatus() {
        User student = User.builder().id(7L).name("Nguyen Van A").email("a@seeql.dev").build();
        when(participants.findByIdAndContestId(11L, 3L)).thenReturn(Optional.of(ContestParticipant.builder()
                .id(11L).user(student).status(ParticipantStatus.DISQUALIFIED).build()));

        var response = service.getContestParticipant(3L, 11L, admin);

        assertThat(response.getUserId()).isEqualTo(7L);
        assertThat(response.getName()).isEqualTo("Nguyen Van A");
        assertThat(response.getStatus()).isEqualTo(ParticipantStatus.DISQUALIFIED);
    }

    @Test
    void rejectsUnknownParticipant() {
        when(participants.findByIdAndContestId(12L, 3L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.getContestParticipant(3L, 12L, admin))
                .isInstanceOf(AppException.class)
                .extracting("errorCode").isEqualTo(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND);
    }

    @Test
    void rejectsTeacherWhoDoesNotOwnContest() {
        assertThatThrownBy(() -> service.getContestParticipant(3L, 11L, otherTeacher))
                .isInstanceOf(AppException.class)
                .extracting("errorCode").isEqualTo(ErrorCode.FORBIDDEN);
        verifyNoInteractions(participants);
    }
}