package com.shawnix.seeql;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.repository.ContestProblemResultRepository;
import com.shawnix.seeql.service.ProblemService;
import com.shawnix.seeql.service.MinioService;
import com.shawnix.seeql.service.ContestService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

class ContestServiceTests {

    private ContestRepository contestRepository;
    private ContestParticipantRepository contestParticipantRepository;
    private UserRepository userRepository;
    private ContestService contestService;

    @BeforeEach
    void setUp() {
        contestRepository = mock(ContestRepository.class);
        contestParticipantRepository = mock(ContestParticipantRepository.class);
        userRepository = mock(UserRepository.class);
        contestService = new ContestService(contestRepository, contestParticipantRepository, userRepository,
                mock(ContestProblemRepository.class), mock(ProblemService.class), mock(SubmissionRepository.class),
                mock(ContestProblemResultRepository.class), mock(MinioService.class));
    }

    @Test
    void getContestParticipants_throwsNotFound_whenContestDoesNotExist() {
        when(contestRepository.findBySlugAndDeletedAtIsNull("non-existing-slug"))
                .thenReturn(Optional.empty());

        assertThatThrownBy(() -> contestService.getContestParticipants("non-existing-slug", null, PageRequest.of(0, 10)))
                .isInstanceOf(AppException.class)
                .extracting("errorCode")
                .isEqualTo(ErrorCode.CONTEST_NOT_FOUND);
    }

    @Test
    void getContestParticipants_returnsPagedResults_whenContestExists() {
        Contest contest = Contest.builder()
                .id(1L)
                .slug("round-1")
                .title("Round 1")
                .build();
        User user = User.builder()
                .id(10L)
                .name("Alice")
                .build();
        ContestParticipant participant = ContestParticipant.builder()
                .id(100L)
                .contest(contest)
                .user(user)
                .status(ParticipantStatus.REGISTERED)
                .build();

        when(contestRepository.findBySlugAndDeletedAtIsNull("round-1")).thenReturn(Optional.of(contest));
        Pageable pageable = PageRequest.of(0, 10);
        when(contestParticipantRepository.findByContestIdWithUser(1L, null, pageable))
                .thenReturn(new PageImpl<>(List.of(participant), pageable, 1));

        PaginationResponse<ContestParticipantResponse> response =
                contestService.getContestParticipants("round-1", null, pageable);

        assertThat(response.getContent()).hasSize(1);
        assertThat(response.getContent().get(0).getUserId()).isEqualTo(10L);
        assertThat(response.getContent().get(0).getName()).isEqualTo("Alice");
        assertThat(response.getContent().get(0).getStatus()).isEqualTo(ParticipantStatus.REGISTERED);
    }

    @Test
    void unregisterContest_throwsNotFound_whenContestDoesNotExist() {
        when(contestRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> contestService.unregisterContest(1L, 10L))
                .isInstanceOf(AppException.class)
                .extracting("errorCode")
                .isEqualTo(ErrorCode.CONTEST_NOT_FOUND);
    }

    @Test
    void unregisterContest_throwsConflict_whenContestIsOngoingOrEnded() {
        Contest contest = Contest.builder()
                .id(1L)
                .status(ContestStatus.ONGOING)
                .startTime(LocalDateTime.now().minusHours(1))
                .endTime(LocalDateTime.now().plusHours(1))
                .build();
        when(contestRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(contest));

        assertThatThrownBy(() -> contestService.unregisterContest(1L, 10L))
                .isInstanceOf(AppException.class)
                .extracting("errorCode")
                .isEqualTo(ErrorCode.CANNOT_UNREGISTER_STARTED_CONTEST);
    }

    @Test
    void unregisterContest_throwsBadRequest_whenUserNotRegistered() {
        Contest contest = Contest.builder()
                .id(1L)
                .status(ContestStatus.UPCOMING)
                .startTime(LocalDateTime.now().plusDays(1))
                .endTime(LocalDateTime.now().plusDays(2))
                .build();
        when(contestRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(contest));
        when(contestParticipantRepository.findByContestIdAndUserId(1L, 10L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> contestService.unregisterContest(1L, 10L))
                .isInstanceOf(AppException.class)
                .extracting("errorCode")
                .isEqualTo(ErrorCode.NOT_REGISTERED_FOR_CONTEST);
    }

    @Test
    void unregisterContest_succeeds_whenConditionsMet() {
        Contest contest = Contest.builder()
                .id(1L)
                .status(ContestStatus.UPCOMING)
                .startTime(LocalDateTime.now().plusDays(1))
                .endTime(LocalDateTime.now().plusDays(2))
                .build();
        ContestParticipant participant = ContestParticipant.builder()
                .id(100L)
                .contest(contest)
                .user(User.builder().id(10L).build())
                .build();

        when(contestRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(contest));
        when(contestParticipantRepository.findByContestIdAndUserId(1L, 10L)).thenReturn(Optional.of(participant));

        contestService.unregisterContest(1L, 10L);

        verify(contestParticipantRepository).delete(participant);
    }
}

