package com.shawnix.seeql;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestClock;
import com.shawnix.seeql.service.ContestParticipantStatusService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

class ContestParticipantStatusServiceTests {
    private final ContestClock clock = new ContestClock("Asia/Ho_Chi_Minh");
    private final UserPrincipal student = new UserPrincipal(7L, "student", "", List.of("USER"));
    private ContestRepository contests;
    private ContestParticipantRepository participants;
    private ContestParticipantStatusService service;

    @BeforeEach
    void setup() {
        contests = mock(ContestRepository.class);
        participants = mock(ContestParticipantRepository.class);
        service = new ContestParticipantStatusService(contests, participants, clock);
    }

    private Contest ongoing(ContestStatus storedStatus) {
        var now = clock.now();
        Contest contest = Contest.builder().id(1L).status(storedStatus)
                .startTime(now.minusHours(1)).endTime(now.plusHours(1)).build();
        when(contests.findBySlugAndDeletedAtIsNull("round")).thenReturn(Optional.of(contest));
        return contest;
    }

    @Test
    void returnsOwnStatusWithEffectiveContestStatus() {
        ongoing(ContestStatus.UPCOMING);
        when(participants.findByContestIdAndUserId(1L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().status(ParticipantStatus.REGISTERED).build()));

        var response = service.getMyStatus("round", student);

        assertThat(response.status()).isEqualTo(ParticipantStatus.REGISTERED);
        assertThat(response.contestStatus()).isEqualTo(ContestStatus.ONGOING);
    }

    @Test
    void returnsDisqualifiedForDisqualifiedParticipant() {
        ongoing(ContestStatus.ONGOING);
        when(participants.findByContestIdAndUserId(1L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().status(ParticipantStatus.DISQUALIFIED).build()));

        assertThat(service.getMyStatus("round", student).status()).isEqualTo(ParticipantStatus.DISQUALIFIED);
    }

    @Test
    void returnsNullStatusWhenNotRegistered() {
        ongoing(ContestStatus.ONGOING);
        when(participants.findByContestIdAndUserId(1L, 7L)).thenReturn(Optional.empty());

        var response = service.getMyStatus("round", student);

        assertThat(response.status()).isNull();
        assertThat(response.contestStatus()).isEqualTo(ContestStatus.ONGOING);
    }

    @Test
    void reportsCancelledContestEvenWithinContestTime() {
        ongoing(ContestStatus.CANCELLED);
        when(participants.findByContestIdAndUserId(1L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().status(ParticipantStatus.REGISTERED).build()));

        assertThat(service.getMyStatus("round", student).contestStatus()).isEqualTo(ContestStatus.CANCELLED);
    }

    @Test
    void requiresAuthentication() {
        assertThatThrownBy(() -> service.getMyStatus("round", null))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.UNAUTHORIZED);
        verifyNoInteractions(contests, participants);
    }
}