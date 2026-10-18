package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository notifications;

    @Transactional(readOnly = true)
    public PaginationResponse<NotificationResponse> getMine(Long userId, Pageable pageable) {
        return PaginationResponse.from(notifications.findByUserIdOrderByCreatedAtDesc(userId, pageable), NotificationResponse::from);
    }

    @Transactional
    public NotificationResponse markRead(Long userId, Long notificationId) {
        var notification = notifications.findByIdAndUserId(notificationId, userId)
                .orElseThrow(() -> new AppException(ErrorCode.NOTIFICATION_NOT_FOUND));
        notification.setRead(true);
        return NotificationResponse.from(notification);
    }
}
