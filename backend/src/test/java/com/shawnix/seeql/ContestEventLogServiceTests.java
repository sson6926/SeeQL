package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.contest.CreateContestEventLogRequest;
import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.ContestEventLogService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;

class ContestEventLogServiceTests {
    private final ContestRepository contests = mock(ContestRepository.class);
    private final ContestParticipantRepository participants = mock(ContestParticipantRepository.class);
    private final ContestEventLogRepository logs = mock(ContestEventLogRepository.class);
    private final ContestEventLogService service = new ContestEventLogService(logs, contests, participants);
    private final UserPrincipal admin = new UserPrincipal(1L, "admin@test.com", "", List.of("ADMIN"));
    private final UserPrincipal teacher = new UserPrincipal(2L, "teacher@test.com", "", List.of("TEACHER"));

    @BeforeEach
    void setUp() {
        when(contests.findByIdAndDeletedAtIsNull(10L)).thenReturn(Optional.of(
                Contest.builder().id(10L).createdBy(User.builder().id(2L).build()).build()));
    }

    @Test
    void recordsTargetParticipantAndServerTimestamp() {
        when(participants.findByContestIdAndUserId(10L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().user(User.builder().id(7L).name("Nguyen Van An").build()).build()));
        when(logs.save(any())).thenAnswer(invocation -> {
            ContestEventLog log = invocation.getArgument(0);
            log.setId(90L);
            log.setCreatedAt(LocalDateTime.of(2026, 12, 6, 10, 0));
            return log;
        });
        var result = service.create(10L, new CreateContestEventLogRequest(7L, " TAB_SWITCH ", " Left tab "), teacher);
        assertThat(result.user().getId()).isEqualTo(7L);
        assertThat(result.user().getName()).isEqualTo("Nguyen Van An");
        assertThat(result.contestId()).isEqualTo(10L);
        assertThat(result.type()).isEqualTo("TAB_SWITCH");
        assertThat(result.message()).isEqualTo("Left tab");
        assertThat(result.createdAt()).isNotNull();
    }

    @Test
    void refusesLoggingForUserOutsideContest() {
        assertThatThrownBy(() -> service.create(10L,
                new CreateContestEventLogRequest(7L, "TAB_SWITCH", "Left tab"), admin))
                .isInstanceOf(AppException.class).extracting("errorCode")
                .isEqualTo(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND);
        verifyNoInteractions(logs);
    }

    @Test
    void rejectsStudentForAllOperations() {
        var student = new UserPrincipal(7L, "student@test.com", "", List.of("USER"));
        assertThatThrownBy(() -> service.getParticipants(10L, null, student)).isInstanceOf(AppException.class);
        assertThatThrownBy(() -> service.getDetails(10L, 7L, student)).isInstanceOf(AppException.class);
        assertThatThrownBy(() -> service.create(10L,
                new CreateContestEventLogRequest(7L, "TAB_SWITCH", "Left tab"), student)).isInstanceOf(AppException.class);
        verifyNoInteractions(logs, participants);
    }

    @Test
    void teacherCannotReadOrWriteAnotherTeachersContest() {
        var other = new UserPrincipal(3L, "other@test.com", "", List.of("TEACHER"));
        assertThatThrownBy(() -> service.getParticipants(10L, null, other))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.FORBIDDEN);
        assertThatThrownBy(() -> service.getDetails(10L, 7L, other)).isInstanceOf(AppException.class);
        assertThatThrownBy(() -> service.create(10L,
                new CreateContestEventLogRequest(7L, "TAB_SWITCH", "Left tab"), other)).isInstanceOf(AppException.class);
        verifyNoInteractions(logs, participants);
    }

    @Test
    void searchTrimsAndEscapesWildcardsWhileAdminCanAccessOtherOwnersContest() {
        service.getParticipants(10L, "  An_100%!  ", admin);
        verify(logs).findParticipantViolations(10L, "An!_100!%!!");
        service.getParticipants(10L, "  ", teacher);
        verify(logs).findParticipantViolations(10L, null);
    }

    @Test
    void detailIsScopedToContestAndParticipantWithEmptyListForZeroViolations() {
        when(participants.findByContestIdAndUserId(10L, 7L)).thenReturn(Optional.of(
                ContestParticipant.builder().user(User.builder().id(7L).build()).build()));
        assertThat(service.getDetails(10L, 7L, admin)).isEmpty();
        verify(logs).findByContest_IdAndUser_IdOrderByCreatedAtDescIdDesc(10L, 7L);
    }

    @Test
    void missingContestReturnsNotFound() {
        assertThatThrownBy(() -> service.getParticipants(999L, null, admin))
                .isInstanceOf(AppException.class).extracting("errorCode").isEqualTo(ErrorCode.CONTEST_NOT_FOUND);
        verifyNoInteractions(logs);
    }
}
