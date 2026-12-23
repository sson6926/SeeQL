package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.contest.CreateContestEventLogRequest;
import com.shawnix.seeql.dto.request.contest.StudentContestEventLogRequest;
import com.shawnix.seeql.dto.response.contest.ContestEventLogResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantViolationResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestEventLog;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import com.shawnix.seeql.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ContestEventLogService {
    private final ContestEventLogRepository logs;
    private final ContestRepository contests;
    private final ContestParticipantRepository participants;
    private final ContestClock contestClock;

    // Cùng một loại vi phạm trong khoảng này chỉ lưu một lần, tránh FE bắn liên tục khi giữ phím
    static final long DUPLICATE_WINDOW_SECONDS = 5;

    @Transactional
    public ContestEventLogResponse create(Long contestId, CreateContestEventLogRequest request, UserPrincipal viewer) {
        Contest contest = requireAccess(contestId, viewer);
        ContestParticipant participant = requireParticipant(contestId, request.userId());
        ContestEventLog log = ContestEventLog.builder()
                .contest(contest)
                .user(participant.getUser())
                .type(request.type().trim())
                .message(request.message().trim())
                .createdAt(contestClock.now())
                .build();
        return ContestEventLogResponse.from(logs.save(log));
    }

    @Transactional
    public boolean recordOwnEvent(Long contestId, StudentContestEventLogRequest request, UserPrincipal viewer) {
        if (viewer == null) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        Contest contest = contests.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        if (contestClock.currentStatus(contest) != ContestStatus.ONGOING) {
            throw new AppException(ErrorCode.CONTEST_NOT_ONGOING);
        }
        ContestParticipant participant = participants.findByContestIdAndUserId(contestId, viewer.id())
                .orElseThrow(() -> new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST));
        if (participant.getStatus() == ParticipantStatus.DISQUALIFIED) {
            throw new AppException(ErrorCode.PARTICIPANT_ALREADY_DISQUALIFIED);
        }
        LocalDateTime now = contestClock.now();
        String type = request.type().trim();
        if (logs.existsByContest_IdAndUser_IdAndTypeAndCreatedAtAfter(
                contestId, viewer.id(), type, now.minusSeconds(DUPLICATE_WINDOW_SECONDS))) {
            return false;
        }
        logs.save(ContestEventLog.builder()
                .contest(contest)
                .user(participant.getUser())
                .type(type)
                .message(request.message().trim())
                .createdAt(now)
                .build());
        return true;
    }

    public List<ContestParticipantViolationResponse> getParticipants(Long contestId, String name, UserPrincipal viewer) {
        requireAccess(contestId, viewer);
        String keyword = name == null || name.isBlank() ? null
                : name.trim().replace("!", "!!").replace("%", "!%").replace("_", "!_");
        return logs.findParticipantViolations(contestId, keyword);
    }

    public List<ContestEventLogResponse> getDetails(Long contestId, Long userId, UserPrincipal viewer) {
        requireAccess(contestId, viewer);
        requireParticipant(contestId, userId);
        return logs.findByContest_IdAndUser_IdOrderByCreatedAtDescIdDesc(contestId, userId)
                .stream().map(ContestEventLogResponse::from).toList();
    }

    private ContestParticipant requireParticipant(Long contestId, Long userId) {
        return participants.findByContestIdAndUserId(contestId, userId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND));
    }

    private Contest requireAccess(Long contestId, UserPrincipal viewer) {
        if (viewer == null || viewer.roles() == null) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        boolean admin = viewer.roles().stream().anyMatch("ADMIN"::equalsIgnoreCase);
        boolean teacher = viewer.roles().stream().anyMatch("TEACHER"::equalsIgnoreCase);
        if (!admin && !teacher) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        Contest contest = contests.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        if (!admin && (contest.getCreatedBy() == null || !contest.getCreatedBy().getId().equals(viewer.id()))) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        return contest;
    }
}
