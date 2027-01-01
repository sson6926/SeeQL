package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.request.notification.NotificationTarget;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class ContestReminderJob {
    private static final NotificationType TYPE = NotificationType.CONTEST_STARTING_SOON;

    private final ContestParticipantRepository participants;
    private final NotificationService notificationService;
    private final ContestClock contestClock;

    @Scheduled(fixedDelay = 30_000)
    @Transactional
    public void notifyUpcomingContests() {
        LocalDateTime now = contestClock.now();
        var participantsToNotify = participants.findRegisteredForUpcomingContests(now, now.plusMinutes(5));
        if (participantsToNotify.isEmpty()) {
            return;
        }

        for (ContestParticipant participant : participantsToNotify) {
            Contest contest = participant.getContest();
            Long userId = participant.getUser().getId();
            String dedupKey = TYPE.name() + ":" + contest.getId();
            NotificationCommand command = new NotificationCommand(
                    TYPE,
                    TYPE.getDefaultTitle(),
                    "Kỳ thi \"" + contest.getTitle() + "\" sẽ bắt đầu trong 5 phút.",
                    NotificationTarget.contest(contest.getId(), contest.getSlug()),
                    dedupKey
            );
            notificationService.notify(userId, command);
        }
    }
}
