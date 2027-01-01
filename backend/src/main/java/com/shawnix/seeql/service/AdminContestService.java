package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.CreateContestRequest;
import com.shawnix.seeql.dto.request.contest.UpdateContestRequest;
import com.shawnix.seeql.dto.response.contest.AdminContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.AdminContestSummaryResponse;
import com.shawnix.seeql.dto.request.contest.AddContestProblemRequest;
import com.shawnix.seeql.dto.request.contest.UpdateContestProblemRequest;
import com.shawnix.seeql.dto.response.contest.ContestProblemAdminResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantAdminResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.util.MediaUrl;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminContestService {

    private final ContestRepository contestRepository;
    private final ContestProblemRepository contestProblemRepository;
    private final ContestParticipantRepository contestParticipantRepository;
    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final SubmissionRepository submissionRepository;
    private final ContestClock contestClock;

    @Transactional(readOnly = true)
    public List<ContestParticipantAdminResponse> getContestParticipants(Long contestId) {
        if (!contestRepository.existsById(contestId)) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        return contestParticipantRepository.findByContestIdOrderByIdAsc(contestId).stream()
                .map(this::toContestParticipantResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestParticipantAdminResponse> getContestCandidates(
            Long contestId,
            String name,
            UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        String normalizedName = (name == null || name.isBlank()) ? null : name.trim();
        Page<User> page = userRepository.findContestCandidates(contestId, normalizedName, pageable);
        return PaginationResponse.from(page, user -> ContestParticipantAdminResponse.builder()
                .id(user.getId())
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .avatarUrl(MediaUrl.publicUrl(user.getAvatarKey()))
                .build());
    }

    @Transactional
    public List<ContestParticipantAdminResponse> addContestParticipants(Long contestId, List<Long> userIds, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        ensureInvitationContest(contest);
        if (contest.getStatus() == ContestStatus.ENDED || contest.getStatus() == ContestStatus.CANCELLED) {
            throw new AppException(ErrorCode.CONTEST_ALREADY_ENDED);
        }

        if (userIds.stream().distinct().count() != userIds.size()) {
            throw new AppException(ErrorCode.CONTEST_PARTICIPANT_ALREADY_EXISTS);
        }
        List<User> users = userIds.stream()
                .map(userId -> userRepository.findByIdAndDeletedAtIsNull(userId)
                        .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND)))
                .toList();
        if (!contestParticipantRepository.findByContestIdAndUserIdIn(contestId, userIds).isEmpty()) {
            throw new AppException(ErrorCode.CONTEST_PARTICIPANT_ALREADY_EXISTS);
        }

        List<ContestParticipant> participants = users.stream()
                .map(user -> ContestParticipant.builder()
                        .contest(contest)
                        .user(user)
                        .status(ParticipantStatus.REGISTERED)
                        .build())
                .toList();
        return contestParticipantRepository.saveAll(participants).stream()
                .map(this::toContestParticipantResponse)
                .toList();
    }

    @Transactional
    public void removeContestParticipants(Long contestId, List<Long> userIds, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        ensureInvitationContest(contest);
        if (contest.getStatus() != ContestStatus.UPCOMING || !contestClock.now().isBefore(contest.getStartTime())) {
            throw new AppException(ErrorCode.CANNOT_REMOVE_STARTED_CONTEST_PARTICIPANT);
        }
        if (userIds.stream().distinct().count() != userIds.size()) {
            throw new AppException(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND);
        }

        List<ContestParticipant> participants = contestParticipantRepository.findByContestIdAndUserIdIn(contestId, userIds);
        if (participants.size() != userIds.size()) {
            throw new AppException(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND);
        }
        contestParticipantRepository.deleteAll(participants);
    }

    @Transactional(readOnly = true)
    public ContestParticipantAdminResponse getContestParticipant(Long contestId, Long participantId, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        return toContestParticipantResponse(getParticipant(contestId, participantId));
    }

    @Transactional
    public ContestParticipantAdminResponse disqualifyContestParticipant(Long contestId, Long participantId, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        ContestParticipant participant = getParticipant(contestId, participantId);
        if (participant.getStatus() == ParticipantStatus.DISQUALIFIED) {
            throw new AppException(ErrorCode.PARTICIPANT_ALREADY_DISQUALIFIED);
        }
        participant.setStatus(ParticipantStatus.DISQUALIFIED);
        return toContestParticipantResponse(participant);
    }

    @Transactional
    public ContestParticipantAdminResponse restoreContestParticipant(Long contestId, Long participantId, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        ContestParticipant participant = getParticipant(contestId, participantId);
        if (participant.getStatus() != ParticipantStatus.DISQUALIFIED) {
            throw new AppException(ErrorCode.PARTICIPANT_NOT_DISQUALIFIED);
        }
        participant.setStatus(ParticipantStatus.REGISTERED);
        return toContestParticipantResponse(participant);
    }

    private ContestParticipant getParticipant(Long contestId, Long participantId) {
        if (!contestRepository.existsById(contestId)) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        return contestParticipantRepository.findByIdAndContestId(participantId, contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PARTICIPANT_NOT_FOUND));
    }

    private void ensureInvitationContest(Contest contest) {
        if (contest.getVisibility() != ContestVisibility.PRIVATE) {
            throw new AppException(ErrorCode.CONTEST_REQUIRES_INVITATION);
        }
    }

    private ContestParticipantAdminResponse toContestParticipantResponse(ContestParticipant participant) {
        return ContestParticipantAdminResponse.builder()
                .id(participant.getId())
                .userId(participant.getUser().getId())
                .name(participant.getUser().getName())
                .email(participant.getUser().getEmail())
                .avatarUrl(MediaUrl.publicUrl(participant.getUser().getAvatarKey()))
                .status(participant.getStatus())
                .build();
    }

    @Transactional
    public AdminContestDetailResponse createContest(CreateContestRequest request, Long creatorId) {
        validateTimes(request.getStartTime(), request.getEndTime(), request.getFreezeTime());

        if (request.getVisibility() == ContestVisibility.PRIVATE) {
            if (request.getPassword() == null || request.getPassword().isBlank()) {
                throw new AppException(ErrorCode.CONTEST_PASSWORD_REQUIRED);
            }
        }

        User creator = userRepository.findByIdAndDeletedAtIsNull(creatorId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        String slug = request.getSlug() != null ? request.getSlug().trim() : "";
        if (slug.isBlank()) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        if (contestRepository.existsBySlug(slug)) {
            throw new AppException(ErrorCode.SLUG_CONFLICT);
        }

        Contest contest = Contest.builder()
                .title(request.getTitle().trim())
                .slug(slug)
                .description(request.getDescription())
                .mode(request.getMode())
                .status(contestClock.statusAt(request.getStartTime(), request.getEndTime(), contestClock.now()))
                .visibility(request.getVisibility())
                .password(request.getVisibility() == ContestVisibility.PRIVATE ? request.getPassword().trim() : null)
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .freezeTime(request.getFreezeTime())
                .createdBy(creator)
                .build();

        return toDetailResponse(contestRepository.save(contest));
    }

    @Transactional(readOnly = true)
    public PaginationResponse<AdminContestSummaryResponse> getContests(
            ContestStatus status,
            String keyword,
            Pageable pageable
    ) {
        return getContests(status, keyword, false, null, pageable);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<AdminContestSummaryResponse> getContests(
            ContestStatus status,
            String keyword,
            boolean mine,
            UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Long createdById = (mine && authenticatedUser != null) ? authenticatedUser.id() : null;
        Long viewerId = isTeacherOnly(authenticatedUser) ? authenticatedUser.id() : null;

        Page<Contest> page = contestRepository.searchAdmin(status, normalizedKeyword, createdById, viewerId, pageable);
        List<Long> contestIds = page.getContent().stream().map(Contest::getId).toList();
        Map<Long, Long> participantCounts = new HashMap<>();
        if (!contestIds.isEmpty()) {
            contestParticipantRepository.countParticipantsByContestIds(contestIds)
                    .forEach(row -> participantCounts.put((Long) row[0], (Long) row[1]));
        }

        return PaginationResponse.from(page, contest -> toSummaryResponse(contest, participantCounts.getOrDefault(contest.getId(), 0L)));
    }

    @Transactional(readOnly = true)
    public AdminContestDetailResponse getContestById(Long id) {
        return getContestById(id, null);
    }

    @Transactional(readOnly = true)
    public AdminContestDetailResponse getContestById(Long id, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        return toDetailResponse(contest);
    }

    @Transactional
    public AdminContestDetailResponse updateContest(Long id, UpdateContestRequest request, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        validateTimes(request.getStartTime(), request.getEndTime(), request.getFreezeTime());

        if (contest.getStatus() == ContestStatus.ONGOING || contest.getStatus() == ContestStatus.ENDED) {
            if (!contest.getStartTime().isEqual(request.getStartTime())) {
                throw new AppException(ErrorCode.CANNOT_EDIT_STARTED_CONTEST);
            }
        }

        String slug = request.getSlug() != null ? request.getSlug().trim() : "";
        if (slug.isBlank()) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        if (contestRepository.existsBySlugAndIdNot(slug, id)) {
            throw new AppException(ErrorCode.SLUG_CONFLICT);
        }

        if (request.getVisibility() == ContestVisibility.PRIVATE) {
            String password = request.getPassword() != null ? request.getPassword().trim() : contest.getPassword();
            if (password == null || password.isBlank()) {
                throw new AppException(ErrorCode.CONTEST_PASSWORD_REQUIRED);
            }
            contest.setPassword(password);
        } else {
            contest.setPassword(null);
        }

        contest.setTitle(request.getTitle().trim());
        contest.setSlug(slug);
        contest.setDescription(request.getDescription());
        contest.setMode(request.getMode());
        // Trạng thái suy ra từ giờ thi, người dùng chỉ chọn được CANCELLED
        contest.setStatus(request.getStatus() == ContestStatus.CANCELLED
                ? ContestStatus.CANCELLED
                : contestClock.statusAt(request.getStartTime(), request.getEndTime(), contestClock.now()));
        contest.setVisibility(request.getVisibility());
        contest.setStartTime(request.getStartTime());
        contest.setEndTime(request.getEndTime());
        contest.setFreezeTime(request.getFreezeTime());

        return toDetailResponse(contestRepository.save(contest));
    }

    @Transactional
    public AdminContestDetailResponse updateContestFreeze(Long id, boolean frozen, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        if (contest.getStatus() == ContestStatus.ENDED || contest.getStatus() == ContestStatus.CANCELLED) {
            throw new AppException(ErrorCode.CONTEST_ALREADY_ENDED);
        }

        contest.setFreezeTime(frozen ? contestClock.now() : null);
        return toDetailResponse(contestRepository.save(contest));
    }

    @Transactional
    public void deleteContest(Long id, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);
        contest.setDeletedAt(LocalDateTime.now());
        contestRepository.save(contest);
    }

    @Transactional(readOnly = true)
    public List<ContestProblemAdminResponse> getContestProblems(Long contestId) {
        if (!contestRepository.existsById(contestId)) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        return contestProblemRepository.findByContestIdOrderByLabelAsc(contestId).stream()
                .map(this::toContestProblemResponse)
                .toList();
    }

    @Transactional
    public ContestProblemAdminResponse addContestProblem(Long contestId, AddContestProblemRequest request, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        if (contest.getStatus() == ContestStatus.ENDED) {
            throw new AppException(ErrorCode.CONTEST_ALREADY_ENDED);
        }

        Problem problem = problemRepository.findByIdAndDeletedAtIsNull(request.getProblemId())
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));

        if (contestProblemRepository.existsByContestIdAndProblemId(contestId, request.getProblemId())) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_ALREADY_EXISTS);
        }

        String label = request.getLabel().trim();
        if (contestProblemRepository.existsByContestIdAndLabelIgnoreCase(contestId, label)) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_LABEL_CONFLICT);
        }

        ContestProblem contestProblem = ContestProblem.builder()
                .contest(contest)
                .problem(problem)
                .label(label)
                .point(request.getPoint())
                .build();

        return toContestProblemResponse(contestProblemRepository.save(contestProblem));
    }

    @Transactional
    public ContestProblemAdminResponse updateContestProblem(Long contestId, Long contestProblemId, UpdateContestProblemRequest request, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        if (contest.getStatus() == ContestStatus.ENDED) {
            throw new AppException(ErrorCode.CONTEST_ALREADY_ENDED);
        }

        ContestProblem contestProblem = contestProblemRepository.findByIdAndContestId(contestProblemId, contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));

        String label = request.getLabel().trim();
        if (contestProblemRepository.existsByContestIdAndLabelIgnoreCaseAndIdNot(contestId, label, contestProblemId)) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_LABEL_CONFLICT);
        }

        contestProblem.setLabel(label);
        contestProblem.setPoint(request.getPoint());

        return toContestProblemResponse(contestProblemRepository.save(contestProblem));
    }

    @Transactional
    public void deleteContestProblem(Long contestId, Long contestProblemId, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkContestOwnerOrAdmin(contest, authenticatedUser);

        ContestProblem contestProblem = contestProblemRepository.findByIdAndContestId(contestProblemId, contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));

        if (submissionRepository.existsByContestProblem_Id(contestProblemId)) {
            throw new AppException(ErrorCode.CANNOT_REMOVE_PROBLEM_WITH_SUBMISSIONS);
        }

        contestProblemRepository.delete(contestProblem);
    }

    private ContestProblemAdminResponse toContestProblemResponse(ContestProblem cp) {
        return ContestProblemAdminResponse.builder()
                .id(cp.getId())
                .problemId(cp.getProblem().getId())
                .label(cp.getLabel())
                .point(cp.getPoint())
                .build();
    }

    private void validateTimes(LocalDateTime start, LocalDateTime end, LocalDateTime freeze) {
        if (!start.isBefore(end)) {
            throw new AppException(ErrorCode.INVALID_CONTEST_TIME);
        }
        if (freeze != null) {
            if (freeze.isBefore(start) || freeze.isAfter(end)) {
                throw new AppException(ErrorCode.INVALID_FREEZE_TIME);
            }
        }
    }

    private AdminContestDetailResponse toDetailResponse(Contest contest) {
        return AdminContestDetailResponse.builder()
                .id(contest.getId())
                .title(contest.getTitle())
                .slug(contest.getSlug())
                .description(contest.getDescription())
                .mode(contest.getMode())
                .status(contest.getStatus())
                .visibility(contest.getVisibility())
                .password(contest.getPassword())
                .startTime(contest.getStartTime())
                .endTime(contest.getEndTime())
                .freezeTime(contest.getFreezeTime())
                .createdBy(UserRefResponse.builder()
                        .id(contest.getCreatedBy().getId())
                        .name(contest.getCreatedBy().getName())
                        .build())
                .createdAt(contest.getCreatedAt())
                .updatedAt(contest.getUpdatedAt())
                .build();
    }

    private AdminContestSummaryResponse toSummaryResponse(Contest contest, long totalParticipants) {
        return AdminContestSummaryResponse.builder()
                .id(contest.getId())
                .title(contest.getTitle())
                .slug(contest.getSlug())
                .mode(contest.getMode())
                .status(contest.getStatus())
                .visibility(contest.getVisibility())
                .startTime(contest.getStartTime())
                .endTime(contest.getEndTime())
                .createdBy(contest.getCreatedBy() != null ? UserRefResponse.from(contest.getCreatedBy()) : null)
                .totalParticipants(totalParticipants)
                .createdAt(contest.getCreatedAt())
                .build();
    }

    @Transactional
    public AdminContestDetailResponse updateContest(Long id, UpdateContestRequest request) {
        return updateContest(id, request, null);
    }

    @Transactional
    public void deleteContest(Long id) {
        deleteContest(id, null);
    }

    @Transactional
    public ContestProblemAdminResponse addContestProblem(Long contestId, AddContestProblemRequest request) {
        return addContestProblem(contestId, request, null);
    }

    @Transactional
    public ContestProblemAdminResponse updateContestProblem(Long contestId, Long contestProblemId, UpdateContestProblemRequest request) {
        return updateContestProblem(contestId, contestProblemId, request, null);
    }

    @Transactional
    public void deleteContestProblem(Long contestId, Long contestProblemId) {
        deleteContestProblem(contestId, contestProblemId, null);
    }

    @Transactional
    public List<ContestParticipantAdminResponse> addContestParticipants(Long contestId, List<Long> userIds) {
        return addContestParticipants(contestId, userIds, null);
    }

    @Transactional
    public void removeContestParticipants(Long contestId, List<Long> userIds) {
        removeContestParticipants(contestId, userIds, null);
    }

    @Transactional
    public ContestParticipantAdminResponse disqualifyContestParticipant(Long contestId, Long participantId) {
        return disqualifyContestParticipant(contestId, participantId, null);
    }

    @Transactional
    public ContestParticipantAdminResponse restoreContestParticipant(Long contestId, Long participantId) {
        return restoreContestParticipant(contestId, participantId, null);
    }

    private boolean isTeacherOnly(UserPrincipal authenticatedUser) {
        if (authenticatedUser == null || authenticatedUser.roles() == null) {
            return false;
        }
        return authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("TEACHER"))
                && authenticatedUser.roles().stream().noneMatch(r -> r.equalsIgnoreCase("ADMIN"));
    }

    private void checkContestOwnerOrAdmin(Contest contest, UserPrincipal authenticatedUser) {
        if (isTeacherOnly(authenticatedUser)) {
            if (contest.getCreatedBy() == null || !contest.getCreatedBy().getId().equals(authenticatedUser.id())) {
                throw new AppException(ErrorCode.FORBIDDEN);
            }
        }
    }
}

