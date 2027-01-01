package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.dto.response.problem.admin.ProblemPublishQueuedResponse;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.security.UserPrincipal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.Executor;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProblemPublishAsyncServiceTests {

    @Mock AdminProblemService adminProblemService;
    @Mock NotificationService notificationService;

    private UserPrincipal adminUser;

    @BeforeEach
    void setUp() {
        adminUser = new UserPrincipal(
                7L,
                "admin@seeql.local",
                "encoded",
                List.of("ADMIN")
        );
    }

    @Test
    void requestPublishValidatesSynchronouslyBeforeQueueing() {
        when(adminProblemService.validateReadyForPublish(10L, adminUser))
                .thenThrow(new AppException(ErrorCode.PROBLEM_PUBLISH_REQUIRES_ACTIVE_DIALECT));

        ProblemPublishAsyncService service = new ProblemPublishAsyncService(
                adminProblemService, notificationService, Runnable::run
        );

        AppException ex = assertThrows(AppException.class, () -> service.requestPublish(10L, adminUser));
        assertEquals(ErrorCode.PROBLEM_PUBLISH_REQUIRES_ACTIVE_DIALECT, ex.getErrorCode());
        verify(notificationService, never()).notify(anyLong(), any());
    }

    @Test
    void successfulBackgroundPublishDispatchesSuccessNotificationViaNotificationService() {
        var target = new AdminProblemService.PublishTarget(42L, "Select Users", "select-users");
        when(adminProblemService.validateReadyForPublish(42L, adminUser)).thenReturn(target);
        when(notificationService.notify(eq(7L), any())).thenReturn(Optional.of(NotificationResponse.builder().id(99L).build()));

        ProblemPublishAsyncService service = new ProblemPublishAsyncService(
                adminProblemService, notificationService, Runnable::run
        );

        ProblemPublishQueuedResponse response = service.requestPublish(42L, adminUser);

        assertEquals(42L, response.problemId());
        assertEquals("select-users", response.slug());
        assertTrue(response.queued());
        assertFalse(response.alreadyInProgress());

        verify(adminProblemService).publishProblem(42L, adminUser);
        ArgumentCaptor<NotificationCommand> captor = ArgumentCaptor.forClass(NotificationCommand.class);
        verify(notificationService).notify(eq(7L), captor.capture());

        NotificationCommand cmd = captor.getValue();
        assertEquals(NotificationType.PROBLEM_PUBLISH_SUCCEEDED, cmd.type());
        assertEquals(NotificationTargetType.PROBLEM, cmd.target().type());
        assertEquals(42L, cmd.target().id());
        assertEquals("select-users", cmd.target().ref());
        assertTrue(cmd.message().contains("Select Users"));
    }

    @Test
    void failedBackgroundPublishDispatchesFailureNotificationWithReason() {
        var target = new AdminProblemService.PublishTarget(55L, "Broken SQL", "broken-sql");
        when(adminProblemService.validateReadyForPublish(55L, adminUser)).thenReturn(target);
        doThrow(new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "Unknown column 'ghost_col'"))
                .when(adminProblemService).publishProblem(55L, adminUser);
        when(notificationService.notify(eq(7L), any())).thenReturn(Optional.of(NotificationResponse.builder().id(100L).build()));

        ProblemPublishAsyncService service = new ProblemPublishAsyncService(
                adminProblemService, notificationService, Runnable::run
        );

        ProblemPublishQueuedResponse response = service.requestPublish(55L, adminUser);
        assertTrue(response.queued());
        assertFalse(response.alreadyInProgress());

        ArgumentCaptor<NotificationCommand> captor = ArgumentCaptor.forClass(NotificationCommand.class);
        verify(notificationService).notify(eq(7L), captor.capture());

        NotificationCommand cmd = captor.getValue();
        assertEquals(NotificationType.PROBLEM_PUBLISH_FAILED, cmd.type());
        assertEquals(NotificationTargetType.PROBLEM, cmd.target().type());
        assertEquals(55L, cmd.target().id());
        assertEquals("broken-sql", cmd.target().ref());
        assertTrue(cmd.message().contains("Unknown column 'ghost_col'"));
    }

    @Test
    void duplicatePublishRequestWhileInFlightReturnsAlreadyInProgressWithoutSpawningSecondTask() {
        var target = new AdminProblemService.PublishTarget(77L, "Concurrent Problem", "concurrent-problem");
        when(adminProblemService.validateReadyForPublish(77L, adminUser)).thenReturn(target);

        List<Runnable> queuedTasks = new ArrayList<>();
        Executor manualExecutor = queuedTasks::add;

        ProblemPublishAsyncService service = new ProblemPublishAsyncService(
                adminProblemService, notificationService, manualExecutor
        );

        ProblemPublishQueuedResponse first = service.requestPublish(77L, adminUser);
        ProblemPublishQueuedResponse second = service.requestPublish(77L, adminUser);

        assertFalse(first.alreadyInProgress());
        assertTrue(second.alreadyInProgress());
        assertEquals(1, queuedTasks.size());

        queuedTasks.get(0).run();

        ProblemPublishQueuedResponse third = service.requestPublish(77L, adminUser);
        assertFalse(third.alreadyInProgress());
        assertEquals(2, queuedTasks.size());
    }
}
