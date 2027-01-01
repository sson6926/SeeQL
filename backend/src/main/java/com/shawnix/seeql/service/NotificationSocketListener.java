package com.shawnix.seeql.service;

import com.shawnix.seeql.event.NotificationCreatedEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationSocketListener {
    private final NotificationSocketService socketService;

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void onNotificationCreated(NotificationCreatedEvent event) {
        try {
            socketService.emit(event.userId(), event.payload());
        } catch (Exception exception) {
            log.warn("Failed to emit notification id={} to userId={}: {}",
                    event.payload() != null ? event.payload().id() : null,
                    event.userId(),
                    exception.getMessage());
        }
    }
}
