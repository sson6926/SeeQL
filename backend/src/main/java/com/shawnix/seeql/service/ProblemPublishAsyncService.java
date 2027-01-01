package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.request.notification.NotificationTarget;
import com.shawnix.seeql.dto.response.problem.admin.ProblemPublishQueuedResponse;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.security.UserPrincipal;
import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executor;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@Service
@Slf4j
public class ProblemPublishAsyncService {
    private final AdminProblemService adminProblemService;
    private final NotificationService notificationService;
    private final Executor executor;
    private final ExecutorService ownedPool;
    private final Set<Long> inFlightProblemIds = ConcurrentHashMap.newKeySet();

    @Autowired
    public ProblemPublishAsyncService(
            AdminProblemService adminProblemService,
            NotificationService notificationService
    ) {
        ExecutorService pool = Executors.newFixedThreadPool(4, runnable -> {
            Thread thread = new Thread(runnable, "problem-publish-worker");
            thread.setDaemon(true);
            return thread;
        });
        this.adminProblemService = adminProblemService;
        this.notificationService = notificationService;
        this.executor = pool;
        this.ownedPool = pool;
    }

    ProblemPublishAsyncService(
            AdminProblemService adminProblemService,
            NotificationService notificationService,
            Executor executor
    ) {
        this.adminProblemService = adminProblemService;
        this.notificationService = notificationService;
        this.executor = executor;
        this.ownedPool = null;
    }

    @PreDestroy
    void shutdown() {
        if (ownedPool != null) {
            ownedPool.shutdownNow();
        }
    }

    public ProblemPublishQueuedResponse requestPublish(Long problemId, UserPrincipal authenticatedUser) {
        AdminProblemService.PublishTarget target = adminProblemService.validateReadyForPublish(problemId, authenticatedUser);
        if (!inFlightProblemIds.add(problemId)) {
            return new ProblemPublishQueuedResponse(target.problemId(), target.slug(), true, true);
        }

        try {
            executor.execute(() -> runPublishAndNotify(target, authenticatedUser));
        } catch (RuntimeException exception) {
            inFlightProblemIds.remove(problemId);
            throw exception;
        }
        return new ProblemPublishQueuedResponse(target.problemId(), target.slug(), true, false);
    }

    private void runPublishAndNotify(AdminProblemService.PublishTarget target, UserPrincipal authenticatedUser) {
        try {
            adminProblemService.publishProblem(target.problemId(), authenticatedUser);
            sendNotification(
                    authenticatedUser,
                    target,
                    NotificationType.PROBLEM_PUBLISH_SUCCEEDED,
                    "Xuất bản bài tập \"" + target.title() + "\" thành công! Hệ thống đã kiểm thử và sinh hash đáp án."
            );
        } catch (Exception exception) {
            log.warn("Async publish failed for problemId={}: {}", target.problemId(), exception.getMessage());
            String reason = extractReason(exception);
            sendNotification(
                    authenticatedUser,
                    target,
                    NotificationType.PROBLEM_PUBLISH_FAILED,
                    "Xuất bản bài tập \"" + target.title() + "\" thất bại: " + reason
            );
        } finally {
            inFlightProblemIds.remove(target.problemId());
        }
    }

    private void sendNotification(
            UserPrincipal authenticatedUser,
            AdminProblemService.PublishTarget target,
            NotificationType type,
            String message
    ) {
        if (authenticatedUser == null || authenticatedUser.id() == null) {
            return;
        }
        try {
            NotificationCommand command = new NotificationCommand(
                    type,
                    type.getDefaultTitle(),
                    message,
                    NotificationTarget.problem(target.problemId(), target.slug()),
                    null
            );
            notificationService.notify(authenticatedUser.id(), command);
        } catch (Exception exception) {
            log.error("Failed to dispatch publish notification for problemId={}, userId={}",
                    target.problemId(), authenticatedUser.id(), exception);
        }
    }

    private String extractReason(Exception exception) {
        if (exception instanceof ResponseStatusException rse && rse.getReason() != null && !rse.getReason().isBlank()) {
            return rse.getReason();
        }
        if (exception instanceof AppException appException && appException.getErrorCode() != null) {
            return appException.getErrorCode().getMessage();
        }
        return exception.getMessage() != null && !exception.getMessage().isBlank()
                ? exception.getMessage()
                : "Lỗi không xác định trong quá trình kiểm thử đáp án";
    }
}
