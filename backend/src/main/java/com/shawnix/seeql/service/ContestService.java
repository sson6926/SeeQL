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
import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.Verdict;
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
import com.shawnix.seeql.util.MediaUrl;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.MinioService;
import org.springframework.data.domain.Sort;

import java.time.LocalDateTime;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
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
        return getContestLeaderboard(slug, false, null);
    }

    @Transactional(readOnly = true)
    public List<ContestLeaderboardEntryResponse> getContestLeaderboard(
            String slug,
            boolean includeUnfrozen,
            UserPrincipal authenticatedUser
    ) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkPrivateContestAccess(contest, authenticatedUser);
        List<ContestParticipant> registered = contestParticipantRepository.findRegisteredByContestId(contest.getId());

        boolean isAdmin = authenticatedUser != null && authenticatedUser.roles() != null
                && authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("ADMIN"));
        boolean isCreator = authenticatedUser != null
                && contest.getCreatedBy() != null
                && contest.getCreatedBy().getId().equals(authenticatedUser.id());

        LocalDateTime now = LocalDateTime.now();
        boolean isContestEnded = contest.getStatus() == ContestStatus.ENDED
                || contest.getStatus() == ContestStatus.CANCELLED
                || (contest.getEndTime() != null && now.isAfter(contest.getEndTime()));
        boolean isFrozen = !isContestEnded
                && contest.getFreezeTime() != null
                && !now.isBefore(contest.getFreezeTime());
        boolean showFrozen = isFrozen && !(includeUnfrozen && (isAdmin || isCreator));
        if (contest.getMode() == ContestMode.ICPC) {
            return getIcpcLeaderboard(contest, registered, showFrozen ? contest.getFreezeTime() : null);
        }

        var scores = new java.util.HashMap<Long, int[]>(); // Lưu kết quả thí sinh gồm tổng điểm và tổng bài làm được
        var lastTimes = new java.util.HashMap<Long, LocalDateTime>();

        if (showFrozen) {
            List<Submission> frozenSubmissions = submissionRepository.findContestSubmissionsBefore(
                    contest.getId(), contest.getFreezeTime()
            );
            var perUserProblem = new java.util.HashMap<Long, Map<Long, int[]>>(); // problemId -> [bestScore, accepted(0/1)]
            for (Submission submission : frozenSubmissions) {
                Long userId = submission.getUser().getId();
                ContestProblem cp = submission.getContestProblem();
                Long cpId = cp.getId();
                int problemPoints = ContestScoring.resolveProblemPoints(cp);
                int submissionScore = ContestScoring.score(submission, problemPoints);

                int[] state = perUserProblem
                        .computeIfAbsent(userId, ignored -> new java.util.HashMap<>())
                        .computeIfAbsent(cpId, ignored -> new int[2]);
                boolean isAccepted = submission.getVerdict() == com.shawnix.seeql.enums.Verdict.ACCEPTED;
                if (isAccepted || state[1] == 1) {
                    state[1] = 1;
                    state[0] = Math.max(state[0], Math.max(submissionScore, problemPoints));
                } else {
                    state[0] = Math.max(state[0], submissionScore);
                }
                if (submission.getSubmittedAt() != null) {
                    lastTimes.merge(userId, submission.getSubmittedAt(), (a, b) -> a.isAfter(b) ? a : b);
                }
            }
            perUserProblem.forEach((userId, problemMap) -> {
                int[] total = new int[2];
                for (int[] st : problemMap.values()) {
                    total[0] += st[0];
                    total[1] += st[1];
                }
                scores.put(userId, total);
            });
        } else {
            List<ContestProblemResult> results = contestProblemResultRepository.findByContestId(contest.getId());
            for (ContestProblemResult result : results) {
                Long userId = result.getUser().getId();
                int[] score = scores.computeIfAbsent(userId, ignored -> new int[2]);
                score[0] += result.getBestScore() == null ? 0 : result.getBestScore();
                if (Boolean.TRUE.equals(result.getAccepted())) score[1]++;
                if (result.getLastSubmitAt() != null) {
                    lastTimes.merge(userId, result.getLastSubmitAt(), (a, b) -> a.isAfter(b) ? a : b);
                }
            }
        }

        // Lưu bảng kết quả, sort theo tổng điểm -> Tổng bài -> Lần nộp cuối
        var rows = registered.stream().map(participant -> {
            int[] score = scores.getOrDefault(participant.getUser().getId(), new int[2]);
            return new ContestLeaderboardEntryResponse.Entry(
                    participant.getUser().getId(),
                    participant.getUser().getName(),
                    MediaUrl.publicUrl(participant.getUser().getAvatarKey()),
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
                            .avatarUrl(row.avatarUrl())
                            .score(row.score())
                            .solvedCount(row.solvedCount())
                            .build()
            );
        return response;
    }

    private List<ContestLeaderboardEntryResponse> getIcpcLeaderboard(
            Contest contest, List<ContestParticipant> registered, LocalDateTime freezeTime) {
        Map<Long, IcpcStanding> standings = new HashMap<>();
        for (ContestParticipant participant : registered) {
            User user = participant.getUser();
            standings.put(user.getId(), new IcpcStanding(user));
        }
        if (standings.isEmpty()) return List.of();

        List<ContestProblem> problems = contestProblemRepository.findByContestIdOrderByLabelAsc(contest.getId());
        java.util.Set<Long> solvedByAnyone = new java.util.HashSet<>();
        for (var submission : submissionRepository.findIcpcSubmissions(
                contest.getId(), contest.getStartTime(), contest.getEndTime(), freezeTime)) {
            IcpcStanding standing = standings.get(submission.getUserId());
            if (standing == null) continue;
            IcpcCell cell = standing.cells.computeIfAbsent(submission.getContestProblemId(), id -> new IcpcCell());
            if (cell.acceptedMinute != null) continue;
            if (submission.getVerdict() != Verdict.ACCEPTED) {
                cell.wrongAttempts++;
                continue;
            }
            long minute = Duration.between(contest.getStartTime(), submission.getSubmittedAt()).toMinutes();
            cell.acceptedMinute = minute;
            cell.firstSolve = solvedByAnyone.add(submission.getContestProblemId());
            standing.solved++;
            Integer points = submission.getProblemPoints();
            standing.score += points == null ? 0 : points;
            standing.penaltyMinutes += minute + 20L * cell.wrongAttempts;
            standing.lastAcceptedMinute = Math.max(standing.lastAcceptedMinute, minute);
        }

        Comparator<IcpcStanding> ranking = Comparator.<IcpcStanding>comparingInt(row -> row.solved).reversed()
                .thenComparingLong(row -> row.penaltyMinutes)
                .thenComparingLong(row -> row.lastAcceptedMinute);
        var ordered = standings.values().stream().sorted(ranking.thenComparing(row -> row.user.getId())).toList();
        List<ContestLeaderboardEntryResponse> response = new ArrayList<>(ordered.size());
        int rank = 0;
        for (int i = 0; i < ordered.size(); i++) {
            IcpcStanding row = ordered.get(i);
            if (i == 0 || ranking.compare(row, ordered.get(i - 1)) != 0) rank = i + 1;
            response.add(ContestLeaderboardEntryResponse.builder()
                    .rank(rank).userId(row.user.getId()).name(row.user.getName())
                    .avatarUrl(MediaUrl.publicUrl(row.user.getAvatarKey()))
                    .score(row.score).solvedCount(row.solved).penaltyMinutes(row.penaltyMinutes)
                    .problems(problems.stream().map(row::toProblemCell).toList())
                    .build());
        }
        return response;
    }

    private static final class IcpcStanding {
        private final User user;
        private final Map<Long, IcpcCell> cells = new HashMap<>();
        private int solved;
        private int score;
        private long penaltyMinutes;
        private long lastAcceptedMinute;

        private IcpcStanding(User user) { this.user = user; }

        private ContestLeaderboardEntryResponse.ProblemCell toProblemCell(ContestProblem problem) {
            IcpcCell cell = cells.getOrDefault(problem.getId(), new IcpcCell());
            return new ContestLeaderboardEntryResponse.ProblemCell(problem.getLabel(), cell.acceptedMinute != null,
                    cell.wrongAttempts, cell.acceptedMinute, cell.firstSolve);
        }
    }

    private static final class IcpcCell {
        private int wrongAttempts;
        private Long acceptedMinute;
        private boolean firstSolve;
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
                .userAvatarUrl(MediaUrl.publicUrl(submission.getUser().getAvatarKey()))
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
        return getContestProblems(slug, (Long) null);
    }

    @Transactional(readOnly = true)
    public List<ContestProblemResponse> getContestProblems(String slug, UserPrincipal authenticatedUser) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkProblemAccess(contest, authenticatedUser);
        Long currentUserId = authenticatedUser == null ? null : authenticatedUser.id();
        return getContestProblems(contest, currentUserId);
    }

    @Transactional(readOnly = true)
    public List<ContestProblemResponse> getContestProblems(String slug, Long currentUserId) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        return getContestProblems(contest, currentUserId);
    }

    private List<ContestProblemResponse> getContestProblems(Contest contest, Long currentUserId) {
        String slug = contest.getSlug();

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
        return getContestProblem(slug, label, dialect, null, false);
    }

    @Transactional(readOnly = true)
    public ProblemDetailResponse getContestProblem(
            String slug,
            String label,
            SqlDialect dialect,
            UserPrincipal authenticatedUser) {
        return getContestProblem(slug, label, dialect, authenticatedUser, true);
    }

    private ProblemDetailResponse getContestProblem(
            String slug,
            String label,
            SqlDialect dialect,
            UserPrincipal authenticatedUser,
            boolean enforceAccess) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        if (enforceAccess) {
            checkProblemAccess(contest, authenticatedUser);
        }
        var contestProblem = contestProblemRepository
                .findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull(slug, label)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));
        if (contestProblem.getProblem().getStatus() != com.shawnix.seeql.enums.QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND);
        }
        return problemService.toDetail(contestProblem.getProblem(), dialect);
    }

    private void checkPrivateContestAccess(Contest contest, UserPrincipal authenticatedUser) {
        if (contest.getVisibility() != ContestVisibility.PRIVATE) {
            return;
        }
        boolean isAdmin = authenticatedUser != null && authenticatedUser.roles() != null
                && authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("ADMIN"));
        boolean isCreator = authenticatedUser != null
                && contest.getCreatedBy() != null
                && contest.getCreatedBy().getId().equals(authenticatedUser.id());
        if (isAdmin || isCreator) {
            return;
        }
        if (authenticatedUser == null) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        ContestParticipant participant = contestParticipantRepository
                .findByContestIdAndUserId(contest.getId(), authenticatedUser.id())
                .orElseThrow(() -> new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST));
        if (participant.getStatus() != ParticipantStatus.REGISTERED) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
    }

    private void checkProblemAccess(Contest contest, UserPrincipal authenticatedUser) {
        boolean isAdmin = authenticatedUser != null && authenticatedUser.roles() != null
                && authenticatedUser.roles().stream().anyMatch(r -> r.equalsIgnoreCase("ADMIN"));
        boolean isCreator = authenticatedUser != null
                && contest.getCreatedBy() != null
                && contest.getCreatedBy().getId().equals(authenticatedUser.id());
        if (isAdmin || isCreator) {
            return;
        }
        if (contest.getStatus() == ContestStatus.CANCELLED) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        LocalDateTime now = LocalDateTime.now();
        if (contest.getStartTime() != null && now.isBefore(contest.getStartTime())) {
            throw new AppException(ErrorCode.CONTEST_NOT_STARTED);
        }
        boolean isOngoing = contest.getStatus() == ContestStatus.ONGOING
                || (contest.getEndTime() != null && !now.isAfter(contest.getEndTime()));
        if (isOngoing) {
            if (authenticatedUser == null) {
                throw new AppException(ErrorCode.UNAUTHORIZED);
            }
            ContestParticipant participant = contestParticipantRepository
                    .findByContestIdAndUserId(contest.getId(), authenticatedUser.id())
                    .orElseThrow(() -> new AppException(ErrorCode.NOT_REGISTERED_FOR_CONTEST));
            if (participant.getStatus() != ParticipantStatus.REGISTERED) {
                throw new AppException(ErrorCode.FORBIDDEN);
            }
        }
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
        return getContestParticipants(slug, keyword, pageable, null);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestParticipantResponse> getContestParticipants(
            String slug,
            String keyword,
            Pageable pageable,
            UserPrincipal authenticatedUser
    ) {
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        checkPrivateContestAccess(contest, authenticatedUser);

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
                .avatarUrl(MediaUrl.publicUrl(cp.getUser().getAvatarKey()))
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
