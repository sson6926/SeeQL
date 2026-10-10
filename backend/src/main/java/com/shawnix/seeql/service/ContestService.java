package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.contest.RegisterContestRequest;
import com.shawnix.seeql.dto.response.contest.ContestDetailResponse;
import com.shawnix.seeql.dto.response.contest.ContestParticipantResponse;
import com.shawnix.seeql.dto.response.contest.ContestSummaryResponse;
import com.shawnix.seeql.dto.response.contest.ContestProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import com.shawnix.seeql.enums.ParticipantStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.repository.ContestProblemRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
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

    @Transactional(readOnly = true)
    public List<ContestProblemResponse> getContestProblems(String slug) {
        if (contestRepository.findBySlugAndDeletedAtIsNull(slug).isEmpty()) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        return contestProblemRepository
                .findByContest_SlugAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNullOrderByLabelAsc(slug)
                .stream()
                .filter(cp -> cp.getProblem().getStatus() == com.shawnix.seeql.enums.QuestionStatus.PUBLISHED)
                .map(cp -> ContestProblemResponse.builder()
                        .label(cp.getLabel())
                        .problemId(cp.getProblem().getId())
                        .title(cp.getProblem().getTitle())
                        .slug(cp.getProblem().getSlug())
                        .questionType(cp.getProblem().getQuestionType())
                        .difficulty(cp.getProblem().getDifficulty())
                        .point(cp.getPoint())
                        .build())
                .toList();
    }

    @Transactional(readOnly = true)
    public ProblemDetailResponse getContestProblem(String slug, String label) {
        if (contestRepository.findBySlugAndDeletedAtIsNull(slug).isEmpty()) {
            throw new AppException(ErrorCode.CONTEST_NOT_FOUND);
        }
        var contestProblem = contestProblemRepository
                .findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull(slug, label)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND));
        if (contestProblem.getProblem().getStatus() != com.shawnix.seeql.enums.QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.CONTEST_PROBLEM_NOT_FOUND);
        }
        return problemService.getProblemBySlug(contestProblem.getProblem().getSlug());
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ContestSummaryResponse> getPublicContests(
            ContestStatus status,
            String keyword,
            Long currentUserId,
            Pageable pageable
    ) {
        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Page<Contest> page = contestRepository.searchPublic(status, normalizedKeyword, pageable);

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
