package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.request.notification.NotificationFilter;
import com.shawnix.seeql.dto.request.notification.NotificationTarget;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.entity.Notification;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.NotificationCategory;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.event.NotificationCreatedEvent;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.NotificationRepository;
import com.shawnix.seeql.repository.UserRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private static final int MAX_TITLE_LENGTH = 255;
    private static final int MAX_MESSAGE_LENGTH = 4000;
    private static final int MAX_TARGET_REF_LENGTH = 300;
    private static final int MAX_DEDUP_KEY_LENGTH = 160;
    private static final int MAX_PAGE_SIZE = 100;

    private final NotificationRepository notifications;
    private final UserRepository users;
    private final ApplicationEventPublisher eventPublisher;

    @Transactional
    public Optional<NotificationResponse> notify(Long userId, NotificationCommand command) {
        validateCommand(command);
        User user = users.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        return persistAndPublish(user, command);
    }

    @Transactional
    public int notifyMany(Collection<Long> userIds, NotificationCommand command) {
        validateCommand(command);
        if (userIds == null || userIds.isEmpty()) {
            return 0;
        }
        Set<Long> uniqueIds = new LinkedHashSet<>();
        for (Long userId : userIds) {
            if (userId != null) {
                uniqueIds.add(userId);
            }
        }
        if (uniqueIds.isEmpty()) {
            return 0;
        }

        List<User> activeUsers = users.findAllById(uniqueIds).stream()
                .filter(user -> user.getDeletedAt() == null)
                .toList();

        int createdCount = 0;
        for (User user : activeUsers) {
            if (persistAndPublish(user, command).isPresent()) {
                createdCount++;
            }
        }
        return createdCount;
    }

    @Transactional(readOnly = true)
    public PaginationResponse<NotificationResponse> getNotifications(
            Long userId,
            NotificationFilter filter,
            Pageable pageable
    ) {
        Pageable safePageable = normalizePageable(pageable);
        NotificationFilter effectiveFilter = filter != null ? filter : NotificationFilter.empty();
        Specification<Notification> spec = buildFilterSpecification(userId, effectiveFilter);
        Page<Notification> page = notifications.findAll(spec, safePageable);
        return PaginationResponse.from(page, NotificationResponse::from);
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {
        return notifications.countByUserIdAndReadAtIsNull(userId);
    }

    @Transactional(readOnly = true)
    public NotificationResponse getNotification(Long userId, Long notificationId) {
        Notification notification = notifications.findByIdAndUserId(notificationId, userId)
                .orElseThrow(() -> new AppException(ErrorCode.NOTIFICATION_NOT_FOUND));
        return NotificationResponse.from(notification);
    }

    @Transactional
    public NotificationResponse markAsRead(Long userId, Long notificationId) {
        Notification notification = notifications.findByIdAndUserId(notificationId, userId)
                .orElseThrow(() -> new AppException(ErrorCode.NOTIFICATION_NOT_FOUND));
        if (notification.getReadAt() == null) {
            notification.setReadAt(LocalDateTime.now());
            notifications.save(notification);
        }
        return NotificationResponse.from(notification);
    }

    @Transactional
    public NotificationResponse markAsUnread(Long userId, Long notificationId) {
        Notification notification = notifications.findByIdAndUserId(notificationId, userId)
                .orElseThrow(() -> new AppException(ErrorCode.NOTIFICATION_NOT_FOUND));
        if (notification.getReadAt() != null) {
            notification.setReadAt(null);
            notifications.save(notification);
        }
        return NotificationResponse.from(notification);
    }

    @Transactional
    public int markAllAsRead(Long userId) {
        return notifications.markAllAsRead(userId, LocalDateTime.now());
    }

    @Transactional
    public int markManyAsRead(Long userId, Collection<Long> notificationIds) {
        if (notificationIds == null || notificationIds.isEmpty()) {
            return 0;
        }
        return notifications.markManyAsRead(userId, notificationIds, LocalDateTime.now());
    }

    @Transactional
    public void delete(Long userId, Long notificationId) {
        int deleted = notifications.deleteByIdAndUserId(notificationId, userId);
        if (deleted == 0) {
            throw new AppException(ErrorCode.NOTIFICATION_NOT_FOUND);
        }
    }

    @Transactional
    public int deleteMany(Long userId, Collection<Long> notificationIds) {
        if (notificationIds == null || notificationIds.isEmpty()) {
            return 0;
        }
        return notifications.deleteManyByUserIdAndIdIn(userId, notificationIds);
    }

    private Optional<NotificationResponse> persistAndPublish(User user, NotificationCommand command) {
        NotificationType type = command.type();
        String title = normalizeRequiredText(
                command.title() != null && !command.title().isBlank() ? command.title() : type.getDefaultTitle(),
                MAX_TITLE_LENGTH
        );
        String message = normalizeRequiredText(command.message(), MAX_MESSAGE_LENGTH);
        NotificationTarget target = command.target();
        NotificationTargetType targetType = target != null ? target.type() : null;
        Long targetId = target != null ? target.id() : null;
        String targetRef = target != null ? normalizeOptionalText(target.ref(), MAX_TARGET_REF_LENGTH) : null;
        String dedupKey = normalizeOptionalText(command.dedupKey(), MAX_DEDUP_KEY_LENGTH);

        Notification saved;
        if (dedupKey != null) {
            LocalDateTime now = LocalDateTime.now();
            int inserted = notifications.insertIgnoreWithDedup(
                    user.getId(),
                    type.name(),
                    title,
                    message,
                    targetType != null ? targetType.name() : null,
                    targetId,
                    targetRef,
                    dedupKey,
                    now
            );
            if (inserted == 0) {
                return Optional.empty();
            }
            saved = notifications.findByUserIdAndDedupKey(user.getId(), dedupKey)
                    .orElseThrow(() -> new IllegalStateException(
                            "Inserted notification missing for userId=" + user.getId() + ", dedupKey=" + dedupKey));
        } else {
            saved = notifications.saveAndFlush(Notification.builder()
                    .user(user)
                    .type(type)
                    .title(title)
                    .message(message)
                    .targetType(targetType)
                    .targetId(targetId)
                    .targetRef(targetRef)
                    .dedupKey(null)
                    .readAt(null)
                    .build());
        }

        NotificationResponse response = NotificationResponse.from(saved);
        eventPublisher.publishEvent(new NotificationCreatedEvent(user.getId(), response));
        return Optional.of(response);
    }

    private Specification<Notification> buildFilterSpecification(Long userId, NotificationFilter filter) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("user").get("id"), userId));

            NotificationCategory category = filter.category();
            if (category != null) {
                List<NotificationType> categoryTypes = NotificationType.byCategory(category);
                if (categoryTypes.isEmpty()) {
                    predicates.add(cb.disjunction());
                } else {
                    predicates.add(root.get("type").in(categoryTypes));
                }
            }

            if (Boolean.TRUE.equals(filter.read())) {
                predicates.add(cb.isNotNull(root.get("readAt")));
            } else if (Boolean.FALSE.equals(filter.read())) {
                predicates.add(cb.isNull(root.get("readAt")));
            }

            String keyword = filter.keyword() != null ? filter.keyword().trim() : "";
            if (!keyword.isEmpty()) {
                String pattern = "%" + keyword.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("title")), pattern),
                        cb.like(cb.lower(root.get("message")), pattern)
                ));
            }

            return cb.and(predicates.toArray(Predicate[]::new));
        };
    }

    private Pageable normalizePageable(Pageable pageable) {
        int pageNumber = pageable != null ? Math.max(0, pageable.getPageNumber()) : 0;
        int pageSize = pageable != null ? Math.min(Math.max(1, pageable.getPageSize()), MAX_PAGE_SIZE) : 20;
        Sort sort = Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id"));
        return PageRequest.of(pageNumber, pageSize, sort);
    }

    private void validateCommand(NotificationCommand command) {
        if (command == null || command.type() == null) {
            throw new IllegalArgumentException("Notification type is required");
        }
        if (command.message() == null || command.message().isBlank()) {
            throw new IllegalArgumentException("Notification message is required");
        }
    }

    private String normalizeRequiredText(String value, int maxLength) {
        String trimmed = value == null ? "" : value.trim();
        if (trimmed.length() <= maxLength) {
            return trimmed;
        }
        return trimmed.substring(0, maxLength - 3) + "...";
    }

    private String normalizeOptionalText(String value, int maxLength) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty()) {
            return null;
        }
        return trimmed.length() <= maxLength ? trimmed : trimmed.substring(0, maxLength);
    }
}
