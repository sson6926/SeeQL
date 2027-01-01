package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.notification.AdminSendNotificationRequest;
import com.shawnix.seeql.dto.request.notification.NotificationCommand;
import com.shawnix.seeql.dto.request.notification.NotificationTarget;
import com.shawnix.seeql.dto.response.notification.AdminSendNotificationResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.enums.NotificationTargetType;
import com.shawnix.seeql.enums.NotificationType;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AdminNotificationService {
    private final NotificationService notificationService;
    private final UserRepository userRepository;
    private final ContestRepository contestRepository;
    private final ContestParticipantRepository contestParticipantRepository;
    private final ProblemRepository problemRepository;

    @Transactional
    public AdminSendNotificationResponse send(AdminSendNotificationRequest request) {
        Contest audienceContest = null;
        Set<Long> recipientIds = new LinkedHashSet<>();

        switch (request.audienceType()) {
            case ALL -> recipientIds.addAll(userRepository.findAllActiveIds());
            case ROLE -> {
                if (request.roleName() == null || request.roleName().isBlank()) {
                    throw new AppException(ErrorCode.INVALID_NOTIFICATION_REQUEST);
                }
                recipientIds.addAll(userRepository.findActiveIdsByRoleName(request.roleName().trim()));
            }
            case USERS -> {
                if (request.userIds() == null || request.userIds().isEmpty()) {
                    throw new AppException(ErrorCode.INVALID_NOTIFICATION_REQUEST);
                }
                request.userIds().stream()
                        .filter(id -> id != null && id > 0)
                        .forEach(recipientIds::add);
                if (recipientIds.isEmpty()) {
                    throw new AppException(ErrorCode.INVALID_NOTIFICATION_REQUEST);
                }
            }
            case CONTEST_PARTICIPANTS -> {
                if (request.contestId() == null) {
                    throw new AppException(ErrorCode.INVALID_NOTIFICATION_REQUEST);
                }
                audienceContest = contestRepository.findByIdAndDeletedAtIsNull(request.contestId())
                        .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
                List<Long> participantUserIds = contestParticipantRepository
                        .findByContestIdOrderByIdAsc(audienceContest.getId())
                        .stream()
                        .map(cp -> cp.getUser().getId())
                        .toList();
                recipientIds.addAll(participantUserIds);
            }
        }

        NotificationType type = request.type() != null ? request.type() : NotificationType.SYSTEM_ANNOUNCEMENT;
        NotificationTarget target = resolveTarget(request, audienceContest);
        NotificationCommand command = new NotificationCommand(
                type,
                request.title(),
                request.message(),
                target,
                request.dedupKey()
        );

        int deliveredCount = notificationService.notifyMany(recipientIds, command);
        return new AdminSendNotificationResponse(recipientIds.size(), deliveredCount);
    }

    private NotificationTarget resolveTarget(AdminSendNotificationRequest request, Contest audienceContest) {
        NotificationTargetType targetType = request.targetType();
        Long targetId = request.targetId();
        String targetRef = request.targetRef() != null && !request.targetRef().isBlank()
                ? request.targetRef().trim()
                : null;

        if (targetType == null) {
            if (audienceContest != null) {
                return NotificationTarget.contest(audienceContest.getId(), audienceContest.getSlug());
            }
            return NotificationTarget.system();
        }

        if (targetType == NotificationTargetType.CONTEST && targetId != null && targetRef == null) {
            Contest contest = audienceContest != null && audienceContest.getId().equals(targetId)
                    ? audienceContest
                    : contestRepository.findByIdAndDeletedAtIsNull(targetId).orElse(null);
            if (contest != null) {
                targetRef = contest.getSlug();
            }
        } else if (targetType == NotificationTargetType.PROBLEM && targetId != null && targetRef == null) {
            Problem problem = problemRepository.findByIdAndDeletedAtIsNull(targetId).orElse(null);
            if (problem != null) {
                targetRef = problem.getSlug();
            }
        }

        return new NotificationTarget(targetType, targetId, targetRef);
    }
}
