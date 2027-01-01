package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.notification.AdminSendNotificationRequest;
import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.request.notification.NotificationFilter;
import com.shawnix.seeql.dto.request.notification.NotificationTarget;
import com.shawnix.seeql.dto.response.notification.AdminSendNotificationResponse;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.NotificationAudienceType;
import com.shawnix.seeql.enums.NotificationCategory;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.NotificationRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.service.AdminNotificationService;
import com.shawnix.seeql.service.NotificationService;
import com.shawnix.seeql.service.NotificationSocketService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@SpringBootTest(properties = {
        "app.judge.enabled=false",
        "spring.task.scheduling.enabled=false"
})
@Testcontainers
class NotificationSystemTests {

    @Container
    static MySQLContainer mysql = new MySQLContainer("mysql:8.4")
            .withDatabaseName("seeql_notif_test")
            .withUsername("test")
            .withPassword("test");

    @DynamicPropertySource
    static void registerProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", mysql::getJdbcUrl);
        registry.add("spring.datasource.username", mysql::getUsername);
        registry.add("spring.datasource.password", mysql::getPassword);
    }

    @Autowired NotificationService notificationService;
    @Autowired AdminNotificationService adminNotificationService;
    @Autowired NotificationRepository notificationRepository;
    @Autowired UserRepository userRepository;
    @Autowired PlatformTransactionManager transactionManager;

    @MockitoBean NotificationSocketService notificationSocketService;

    private User alice;
    private User bob;

    @BeforeEach
    void setUp() {
        notificationRepository.deleteAll();
        reset(notificationSocketService);

        alice = userRepository.findByEmailIgnoreCaseAndDeletedAtIsNull("alice.notif@seeql.local")
                .orElseGet(() -> userRepository.save(User.builder()
                        .name("Alice Notif")
                        .email("alice.notif@seeql.local")
                        .password("hashed")
                        .build()));
        bob = userRepository.findByEmailIgnoreCaseAndDeletedAtIsNull("bob.notif@seeql.local")
                .orElseGet(() -> userRepository.save(User.builder()
                        .name("Bob Notif")
                        .email("bob.notif@seeql.local")
                        .password("hashed")
                        .build()));
    }

    @Test
    void atomicDeduplicationHandlesConcurrentThreadsAndEmitsOnlyOnce() throws Exception {
        int threads = 6;
        CountDownLatch ready = new CountDownLatch(threads);
        CountDownLatch start = new CountDownLatch(1);
        CountDownLatch done = new CountDownLatch(threads);
        AtomicInteger created = new AtomicInteger();

        ExecutorService pool = Executors.newFixedThreadPool(threads);
        try {
            for (int i = 0; i < threads; i++) {
                pool.submit(() -> {
                    ready.countDown();
                    try {
                        start.await();
                        Optional<NotificationResponse> res = notificationService.notify(
                                alice.getId(),
                                new NotificationCommand(
                                        NotificationType.CONTEST_STARTING_SOON,
                                        "Kỳ thi sắp bắt đầu",
                                        "Kỳ thi SQL Challenge sẽ bắt đầu trong 5 phút.",
                                        NotificationTarget.contest(101L, "sql-challenge"),
                                        "CONTEST_STARTING_SOON:101"
                                )
                        );
                        if (res.isPresent()) {
                            created.incrementAndGet();
                        }
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                    } finally {
                        done.countDown();
                    }
                });
            }
            ready.await();
            start.countDown();
            done.await();
        } finally {
            pool.shutdownNow();
        }

        assertEquals(1, created.get());
        assertEquals(1L, notificationService.getUnreadCount(alice.getId()));
        verify(notificationSocketService, times(1)).emit(eq(alice.getId()), any(NotificationResponse.class));
    }

    @Test
    void rolledBackTransactionDoesNotEmitSocketNotification() {
        TransactionTemplate tx = new TransactionTemplate(transactionManager);
        assertThrows(RuntimeException.class, () -> tx.executeWithoutResult(status -> {
            notificationService.notify(
                    alice.getId(),
                    new NotificationCommand(
                            NotificationType.SYSTEM_ANNOUNCEMENT,
                            "Bảo trì",
                            "Hệ thống bảo trì lúc 23h",
                            NotificationTarget.system(),
                            null
                    )
            );
            throw new RuntimeException("force rollback");
        }));

        assertEquals(0L, notificationService.getUnreadCount(alice.getId()));
        verify(notificationSocketService, never()).emit(anyLong(), any());
    }

    @Test
    void filterSearchReadUnreadBulkAndOwnershipWorkEndToEnd() {
        NotificationResponse n1 = notificationService.notify(
                alice.getId(),
                new NotificationCommand(
                        NotificationType.CONTEST_STARTING_SOON,
                        "Kỳ thi SQL mùa thu",
                        "Bắt đầu trong 5 phút",
                        NotificationTarget.contest(10L, "sql-autumn"),
                        "CONTEST_STARTING_SOON:10"
                )
        ).orElseThrow();
        NotificationResponse n2 = notificationService.notify(
                alice.getId(),
                new NotificationCommand(
                        NotificationType.PROBLEM_PUBLISH_SUCCEEDED,
                        "Xuất bản bài tập thành công",
                        "Bài tập JOIN nâng cao đã sẵn sàng",
                        NotificationTarget.problem(20L, "join-nang-cao"),
                        null
                )
        ).orElseThrow();
        NotificationResponse n3 = notificationService.notify(
                alice.getId(),
                new NotificationCommand(
                        NotificationType.PLAYGROUND_QUOTA_WARNING,
                        "Sắp hết hạn mức Playground",
                        "Bạn đã sử dụng 90% hạn mức",
                        NotificationTarget.playgroundSession("550e8400-e29b-41d4-a716-446655440000"),
                        null
                )
        ).orElseThrow();

        assertEquals(3L, notificationService.getUnreadCount(alice.getId()));
        assertEquals(NotificationCategory.PLAYGROUND, n3.category());
        assertEquals(NotificationTargetType.PLAYGROUND_SESSION, n3.targetType());
        assertEquals("550e8400-e29b-41d4-a716-446655440000", n3.targetRef());

        // Filter by category
        var contestPage = notificationService.getNotifications(
                alice.getId(),
                new NotificationFilter(NotificationCategory.CONTEST, null, null),
                PageRequest.of(0, 10)
        );
        assertEquals(1, contestPage.getTotalElements());
        assertEquals("sql-autumn", contestPage.getContent().get(0).targetRef());

        // Filter by keyword
        var keywordPage = notificationService.getNotifications(
                alice.getId(),
                new NotificationFilter(null, null, "90% hạn mức"),
                PageRequest.of(0, 10)
        );
        assertEquals(1, keywordPage.getTotalElements());
        assertEquals(n3.id(), keywordPage.getContent().get(0).id());

        // Mark read & unread
        NotificationResponse readN1 = notificationService.markAsRead(alice.getId(), n1.id());
        assertTrue(readN1.read());
        assertNotNull(readN1.readAt());
        assertEquals(2L, notificationService.getUnreadCount(alice.getId()));

        NotificationResponse unreadN1 = notificationService.markAsUnread(alice.getId(), n1.id());
        assertFalse(unreadN1.read());
        assertNull(unreadN1.readAt());
        assertEquals(3L, notificationService.getUnreadCount(alice.getId()));

        // Bulk read
        int bulkReadCount = notificationService.markManyAsRead(alice.getId(), List.of(n1.id(), n2.id()));
        assertEquals(2, bulkReadCount);
        assertEquals(1L, notificationService.getUnreadCount(alice.getId()));

        // Filter unread only
        var unreadPage = notificationService.getNotifications(
                alice.getId(),
                new NotificationFilter(null, false, null),
                PageRequest.of(0, 10)
        );
        assertEquals(1, unreadPage.getTotalElements());
        assertEquals(n3.id(), unreadPage.getContent().get(0).id());

        // Ownership enforcement: Bob cannot read or delete Alice's notification
        AppException readDenied = assertThrows(AppException.class,
                () -> notificationService.getNotification(bob.getId(), n1.id()));
        assertEquals(ErrorCode.NOTIFICATION_NOT_FOUND, readDenied.getErrorCode());

        AppException deleteDenied = assertThrows(AppException.class,
                () -> notificationService.delete(bob.getId(), n1.id()));
        assertEquals(ErrorCode.NOTIFICATION_NOT_FOUND, deleteDenied.getErrorCode());

        // Mark all as read & delete / bulk delete
        assertEquals(1, notificationService.markAllAsRead(alice.getId()));
        assertEquals(0L, notificationService.getUnreadCount(alice.getId()));

        notificationService.delete(alice.getId(), n1.id());
        assertEquals(2, notificationService.deleteMany(alice.getId(), List.of(n2.id(), n3.id())));
        assertEquals(0, notificationService.getNotifications(alice.getId(), NotificationFilter.empty(), PageRequest.of(0, 10)).getTotalElements());
    }

    @Test
    void adminBroadcastSendsByAudienceAndRespectsDedupKey() {
        AdminSendNotificationResponse first = adminNotificationService.send(new AdminSendNotificationRequest(
                NotificationAudienceType.USERS,
                null,
                List.of(alice.getId(), bob.getId()),
                null,
                NotificationType.SYSTEM_MAINTENANCE,
                "Bảo trì định kỳ",
                "Hệ thống sẽ bảo trì lúc 02:00 sáng mai.",
                NotificationTargetType.SYSTEM,
                null,
                null,
                "MAINT:2027-01-02"
        ));
        assertEquals(2, first.targetedUsers());
        assertEquals(2, first.deliveredCount());
        assertEquals(1L, notificationService.getUnreadCount(alice.getId()));
        assertEquals(1L, notificationService.getUnreadCount(bob.getId()));

        // Re-sending with same dedupKey delivers 0 duplicates
        AdminSendNotificationResponse duplicate = adminNotificationService.send(new AdminSendNotificationRequest(
                NotificationAudienceType.USERS,
                null,
                List.of(alice.getId(), bob.getId()),
                null,
                NotificationType.SYSTEM_MAINTENANCE,
                "Bảo trì định kỳ",
                "Hệ thống sẽ bảo trì lúc 02:00 sáng mai.",
                NotificationTargetType.SYSTEM,
                null,
                null,
                "MAINT:2027-01-02"
        ));
        assertEquals(2, duplicate.targetedUsers());
        assertEquals(0, duplicate.deliveredCount());
        verify(notificationSocketService, times(1)).emit(eq(alice.getId()), any());
        verify(notificationSocketService, times(1)).emit(eq(bob.getId()), any());
    }
}
