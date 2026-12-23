package com.shawnix.seeql.service;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.Notification;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class ContestReminderJob {
    private static final String TYPE = "CONTEST_STARTING_SOON";

    private final ContestParticipantRepository participants;
    private final NotificationRepository notifications;
    private final NotificationSocketService socket;
    private final ContestClock contestClock;

    @Scheduled(fixedDelay = 30_000)
    @Transactional
    public void notifyUpcomingContests() {
        LocalDateTime now = contestClock.now();
        var participantsToNotify = participants.findRegisteredForUpcomingContests(now, now.plusMinutes(5));
        if (participantsToNotify.isEmpty()) return;

        Set<Long> userIds = participantsToNotify.stream()
                .map(participant -> participant.getUser().getId())
                .collect(Collectors.toSet());
        Set<Long> contestIds = participantsToNotify.stream()
                .map(participant -> participant.getContest().getId())
                .collect(Collectors.toSet());
        Set<ReminderKey> existingNotifications = notifications
                .findByUserIdInAndContestIdInAndType(userIds, contestIds, TYPE)
                .stream()
                .map(notification -> new ReminderKey(notification.getUser().getId(), notification.getContest().getId()))
                .collect(Collectors.toSet());

        for (ContestParticipant participant : participantsToNotify) {
            Contest contest = participant.getContest();
            Long userId = participant.getUser().getId();
            ReminderKey key = new ReminderKey(userId, contest.getId());
            if (existingNotifications.contains(key)) continue;

            Notification notification = notifications.save(Notification.builder()
                    .user(participant.getUser())
                    .contest(contest)
                    .type(TYPE)
                    .message("Kỳ thi \"" + contest.getTitle() + "\" sẽ bắt đầu trong 5 phút.")
                    .build());
            notifications.flush();
            socket.emit(notification);
            existingNotifications.add(key);
        }
    }

    private record ReminderKey(Long userId, Long contestId) {}
}
