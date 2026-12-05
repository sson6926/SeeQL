package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.RegisterContestRequest;
import com.shawnix.seeql.dto.response.contest.ContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantResponse;
import com.shawnix.seeql.dto.response.contest.ContestSummaryResponse;
import com.shawnix.seeql.dto.response.contest.ContestProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.contest.ContestLeaderboardEntryResponse;
import com.shawnix.seeql.dto.response.contest.ContestSubmissionResponse;
import com.shawnix.seeql.dto.response.contest.ContestSubmissionDetailResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.ContestProblemResult;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.repository.ContestProblemResultRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.service.MinioService;
import org.springframework.data.domain.Sort;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContestService {

    private final ContestRepository contestRepository;
    private final ContestParticipantRepository contestParticipantRepository;
    private final UserRepository userRepository;
    private final ContestProblemRepository contestProblemRepository;
    private final ProblemService problemService;
    private final SubmissionRepository submissionRepository;
    private final ContestProblemResultRepository contestProblemResultRepository;
    private final MinioService minioService;

    @Transactional(readOnly = true)
    public List<ContestLeaderboardEntryResponse> getContestLeaderboard(String slug) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        List<ContestParticipant> registered = contestParticipantRepository.findRegisteredByContestId(contest.getId());
        List<ContestProblemResult> results = contestProblemResultRepository.findByContestId(contest.getId());
        var scores = new java.util.HashMap<Long, int[]>(); // Lưu kết quả thí sinh gồm tổng điểm và tổng bài làm được
        var lastTimes = new java.util.HashMap<Long, LocalDateTime>();
        for (ContestProblemResult result : results) {
            Long userId = result.getUser().getId();
            int[] score = scores.computeIfAbsent(userId, ignored -> new int[2]);
            score[0] += result.getBestScore() == null ? 0 : result.getBestScore();
            if (Boolean.TRUE.equals(result.getAccepted())) score[1]++;
            if (result.getLastSubmitAt() != null) {
                lastTimes.merge(userId, result.getLastSubmitAt(), (a, b) -> a.isAfter(b) ? a : b);
            }
        }

        // Lưu bảng kết quả, sort theo tổng điểm -> Tổng bài -> Lần nộp cuối
        var rows = registered.stream().map(participant -> {
            int[] score = scores.getOrDefault(participant.getUser().getId(), new int[2]);
            return new ContestLeaderboardEntryResponse.Entry(
                    participant.getUser().getId(),
                    participant.getUser().getName(),
                    score[0],
                    score[1],
                    lastTimes.get(participant.getUser().getId()));
        }).sorted(java.util.Comparator.comparingInt(ContestLeaderboardEntryResponse.Entry::score).reversed()
                .thenComparing(java.util.Comparator.comparingInt(ContestLeaderboardEntryResponse.Entry::solvedCount).reversed())
                .thenComparing(ContestLeaderboardEntryResponse.Entry::lastSubmitAt, java.util.Comparator.nullsLast(java.util.Comparator.naturalOrder())))
                .toList();
        List<ContestLeaderboardEntryResponse> response = new java.util.ArrayList<>();
        int rank = 1;
        for (var row : rows)
            response.add(
                    ContestLeaderboardEntryResponse.builder()
                            .rank(rank++)
                            .userId(row.userId())
                            .name(row.name())
                            .score(row.score())
                            .solvedCount(row.solvedCount())
                            .build()
            );
        return response;
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestSubmissionResponse> getContestSubmissionsForUser(
            String slug,
            boolean mineOnly,
            com.shawnix.seeql.security.UserPrincipal authenticatedUser,
            Pageable pageable
    ) {
        if (authenticatedUser == null) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        boolean isStaff = authenticatedUser.roles() != null && authenticatedUser.roles().stream()
                .anyMatch(r -> r.equalsIgnoreCase("ADMIN") || r.equalsIgnoreCase("TEACHER"));
        if (!isStaff && !mineOnly) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        return getContestSubmissions(slug, mineOnly, authenticatedUser.id(), pageable);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestSubmissionResponse> getContestSubmissions(String slug, boolean mineOnly, Long userId, Pageable pageable) {
        if (mineOnly && userId == null) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        var page = submissionRepository.findContestSubmissions(contest.getId(), mineOnly ? userId : null, pageable);
        return PaginationResponse.from(page, ContestSubmissionResponse::from);
    }

    @Transactional(readOnly = true)
    public ContestSubmissionDetailResponse getContestSubmission(String slug, Long submissionId, Long currentUserId) {
        return getContestSubmission(slug, submissionId, currentUserId, false);
    }

    @Transactional(readOnly = true)
    public ContestSubmissionDetailResponse getContestSubmission(
            String slug,
            Long submissionId,
            com.shawnix.seeql.security.UserPrincipal authenticatedUser
    ) {
        Long currentUserId = authenticatedUser == null ? null : authenticatedUser.id();
        boolean isAdmin = authenticatedUser != null && authenticatedUser.roles() != null
                && authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("ADMIN"));
        return getContestSubmission(slug, submissionId, currentUserId, isAdmin);
    }

    private ContestSubmissionDetailResponse getContestSubmission(
            String slug,
            Long submissionId,
            Long currentUserId,
            boolean isAdmin
    ) {
        Submission submission = submissionRepository.findContestSubmission(slug, submissionId)
                .orElseThrow(() -> new AppException(ErrorCode.SUBMISSION_NOT_FOUND));
        boolean isOwner = currentUserId != null && submission.getUser().getId().equals(currentUserId);
        boolean isContestCreator = currentUserId != null
                && submission.getContestProblem() != null
                && submission.getContestProblem().getContest() != null
                && submission.getContestProblem().getContest().getCreatedBy() != null
                && submission.getContestProblem().getContest().getCreatedBy().getId().equals(currentUserId);
        String sql = (isOwner || isAdmin || isContestCreator)
                ? minioService.readText(submission.getSqlQueryKey())
                : null;
        return ContestSubmissionDetailResponse.builder()
                .id(submission.getId())
                .userId(submission.getUser().getId())
                .username(submission.getUser().getName())
                .label(submission.getContestProblem().getLabel())
                .dialect(submission.getDialect())
                .status(submission.getStatus())
                .verdict(submission.getVerdict())
                .executionTimeMs(submission.getExecutionTimeMs())
                .score(ContestSubmissionResponse.resolveScore(submission))
                .passedCount(submission.getPassedCount())
                .totalCount(submission.getTotalCount())
                .submittedAt(submission.getSubmittedAt())
                .sql(sql)
                .build();
    }

    @Transactional(readOnly = true)
    public List<ContestProblemResponse> getContestProblems(String slug) {
        return getContestProblems(slug, null);
    }

    @Transactional(readOnly = true)
    public List<ContestProblemResponse> getContestProblems(String slug, Long currentUserId) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));

        List<ContestProblem> problems = contestProblemRepository
                .findByContest_SlugAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNullOrderByLabelAsc(slug)
                .stream()
                .filter(cp -> cp.getProblem().getStatus() == com.shawnix.seeql.enums.QuestionStatus.PUBLISHED)
                .toList();

        List<ContestProblemResult> allResults = contestProblemResultRepository.findByContestId(contest.getId());
        Map<Long, List<ContestProblemResult>> resultsByProblem = allResults.stream()
                .collect(Collectors.groupingBy(r -> r.getContestProblem().getId()));

        return problems.stream().map(cp -> {
            List<ContestProblemResult> cpResults = resultsByProblem.getOrDefault(cp.getId(), Collections.emptyList());
            long solved = cpResults.stream().filter(r -> Boolean.TRUE.equals(r.getAccepted())).count();
            long totalSubs = cpResults.stream().mapToLong(r -> r.getAttemptCount() != null ? r.getAttemptCount() : 0).sum();

            String userStatus = null;
            if (currentUserId != null) {
                var myResult = cpResults.stream()
                        .filter(r -> r.getUser().getId().equals(currentUserId))
                        .findFirst();
                if (myResult.isPresent()) {
                    if (Boolean.TRUE.equals(myResult.get().getAccepted())) {
                        userStatus = "ACCEPTED";
                    } else if (myResult.get().getAttemptCount() != null && myResult.get().getAttemptCount() > 0) {
                        userStatus = "ATTEMPTED";
                    }
                }
            }

            return ContestProblemResponse.builder()
                    .id(cp.getId())
                    .label(cp.getLabel())
                    .problemId(cp.getProblem().getId())
                    .title(cp.getProblem().getTitle())
                    .slug(cp.getProblem().getSlug())
                    .questionType(cp.getProblem().getQuestionType())
                    .difficulty(cp.getProblem().getDifficulty())
                    .point(cp.getPoint())
                    .userStatus(userStatus)
                    .solvedCount(solved)
                    .submissionCount(totalSubs)
                    .build();
        }).toList();
    }

    @Transactional(readOnly = true)
    public ProblemDetailResponse getContestProblem(String slug, String label) {
        return getContestProblem(slug, label, null);
    }

    @Transactional(readOnly = true)
    public ProblemDetailResponse getContestProblem(String slug, String label, SqlDialect dialect) {
        if (contestRepository.findBySlugAndDeletedAtIsNull(slug).isEmpty()) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        var contestProblem = contestProblemRepository
                .findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull(slug, label)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));
        if (contestProblem.getProblem().getStatus() != com.shawnix.seeql.enums.QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND);
        }
        return problemService.toDetail(contestProblem.getProblem(), dialect);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestSummaryResponse> getPublicContests(
            ContestStatus status,
            String keyword,
            Long currentUserId,
            Pageable pageable
    ) {
        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Page<Contest> page = contestRepository.searchVisibleToUser(status, normalizedKeyword, currentUserId, pageable);

        Set<Long> registeredContestIds;
        if (currentUserId != null && !page.isEmpty()) {
            List<Long> contestIds = page.getContent().stream().map(Contest::getId).toList();
            registeredContestIds = contestParticipantRepository.findByUserIdAndContestIdIn(currentUserId, contestIds)
                    .stream()
                    .map(cp -> cp.getContest().getId())
                    .collect(Collectors.toSet());
        } else {
            registeredContestIds = Collections.emptySet();
        }

        return PaginationResponse.from(page, c -> ContestSummaryResponse.builder()
                .id(c.getId())
                .title(c.getTitle())
                .slug(c.getSlug())
                .mode(c.getMode())
                .status(c.getStatus())
                .visibility(c.getVisibility())
                .startTime(c.getStartTime())
                .endTime(c.getEndTime())
                .isRegistered(currentUserId != null ? registeredContestIds.contains(c.getId()) : false)
                .build());
    }

    @Transactional(readOnly = true)
    public ContestDetailResponse getContestBySlug(String slug, Long currentUserId) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));

        boolean isRegistered = false;
        if (currentUserId != null) {
            isRegistered = contestParticipantRepository.existsByContestIdAndUserId(contest.getId(), currentUserId);
        }

        return ContestDetailResponse.builder()
                .id(contest.getId())
                .title(contest.getTitle())
                .slug(contest.getSlug())
                .description(contest.getDescription())
                .mode(contest.getMode())
                .status(contest.getStatus())
                .visibility(contest.getVisibility())
                .startTime(contest.getStartTime())
                .endTime(contest.getEndTime())
                .freezeTime(contest.getFreezeTime())
                .createdBy(com.shawnix.seeql.dto.response.user.UserRefResponse.from(contest.getCreatedBy()))
                .isRegistered(isRegistered)
                .build();
    }

    @Transactional
    public void registerContest(Long contestId, RegisterContestRequest request, Long currentUserId) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));

        if (contest.getStatus() == ContestStatus.ENDED) {
            throw new AppException(ErrorCode.CONTEST_ALREADY_ENDED);
        }

        if (contest.getVisibility() == ContestVisibility.PRIVATE) {
            String submittedPassword = request != null && request.getPassword() != null ? request.getPassword().trim() : "";
            if (submittedPassword.isEmpty() || !submittedPassword.equals(contest.getPassword())) {
                throw new AppException(ErrorCode.INVALID_CONTEST_PASSWORD);
            }
        }

        var existingParticipant = contestParticipantRepository.findByContestIdAndUserId(contestId, currentUserId);
        if (existingParticipant.isPresent()) {
            if (existingParticipant.get().getStatus() == ParticipantStatus.DISQUALIFIED) {
                throw new AppException(ErrorCode.PARTICIPANT_ALREADY_DISQUALIFIED);
            }
            throw new AppException(ErrorCode.ALREADY_REGISTERED_FOR_CONTEST);
        }

        User user = userRepository.findByIdAndDeletedAtIsNull(currentUserId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        ContestParticipant participant = ContestParticipant.builder()
                .contest(contest)
                .user(user)
                .status(ParticipantStatus.REGISTERED)
                .build();

        contestParticipantRepository.save(participant);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestParticipantResponse> getContestParticipants(
            String slug,
            String keyword,
            Pageable pageable
    ) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));

        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Page<ContestParticipant> page = contestParticipantRepository.findByContestIdWithUser(
                contest.getId(),
                normalizedKeyword,
                pageable
        );

        return PaginationResponse.from(page, cp -> ContestParticipantResponse.builder()
                .id(cp.getId())
                .userId(cp.getUser().getId())
                .name(cp.getUser().getName())
                .status(cp.getStatus())
                .registeredAt(cp.getCreatedAt())
                .build());
    }

    @Transactional
    public void unregisterContest(Long contestId, Long currentUserId) {
        Contest contest = contestRepository.findByIdAndDeletedAtIsNull(contestId)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));

        if (contest.getStatus() != ContestStatus.UPCOMING || LocalDateTime.now().isAfter(contest.getStartTime())) {
            throw new AppException(ErrorCode.CANNOT_UNREGISTER_STARTED_CONTEST);
        }

        ContestParticipant participant = contestParticipantRepository.findByContestIdAndUserId(contestId, currentUserId)
                .orElseThrow(() -> new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST));

        contestParticipantRepository.delete(participant);
    }
}
