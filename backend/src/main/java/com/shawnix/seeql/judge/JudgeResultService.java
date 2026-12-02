package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.entity.ContestProblemResult;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.repository.ContestProblemResultRepository;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class JudgeResultService {
    private static final int MAX_ERROR_MESSAGE_LENGTH = 2_000;

    private final SubmissionRepository submissionRepository;
    private final SubmissionResultCache submissionResultCache;
    private final ContestProblemResultRepository contestProblemResultRepository;

    @Transactional
    public void apply(JudgeMessages.Result result) {
        if (result.submissionId() == null || result.status() == null) {
            throw new IllegalArgumentException("Missing result identity/status");
        }
        var optionalSubmission = submissionRepository.findByIdForUpdate(result.submissionId());
        if (optionalSubmission.isEmpty()) {
            return; // A late duplicate for an expired RUN.
        }

        Submission submission = optionalSubmission.get();
        validateFinalResult(result, submission);
        if (submission.isTerminal()) {
            if (matchesStoredResult(result, submission)) {
                submissionResultCache.putAfterCommit(SubmissionResponse.from(submission, result.cases()));
            }
            return;
        }

        submission.setStatus(result.status());
        submission.setVerdict(result.verdict());
        submission.setExecutionTimeMs(result.executionTimeMs());
        submission.setPassedCount(result.passedCount());
        submission.setErrorMessage(truncate(result.errorMessage()));
        submission.setFinishedAt(LocalDateTime.now(ZoneOffset.UTC));
        updateContestProblemResult(submission);
        submissionResultCache.putAfterCommit(SubmissionResponse.from(submission, result.cases()));
    }

    private void updateContestProblemResult(Submission submission) {
        if (submission.getContestProblem() == null || submission.getKind() != SubmissionKind.SUBMIT) {
            return;
        }
        ContestProblem cp = submission.getContestProblem();
        User user = submission.getUser();
        if (cp == null || user == null) return;

        ContestProblemResult cpr = contestProblemResultRepository
                .findByContestProblem_IdAndUser_Id(cp.getId(), user.getId())
                .orElseGet(() -> ContestProblemResult.builder()
                        .contestProblem(cp)
                        .user(user)
                        .attemptCount(0)
                        .bestScore(0)
                        .accepted(false)
                        .build());

        cpr.setAttemptCount((cpr.getAttemptCount() == null ? 0 : cpr.getAttemptCount()) + 1);
        cpr.setLastSubmitAt(submission.getFinishedAt() != null ? submission.getFinishedAt() : LocalDateTime.now(ZoneOffset.UTC));

        boolean isAccepted = submission.getVerdict() == Verdict.ACCEPTED;
        if (isAccepted || Boolean.TRUE.equals(cpr.getAccepted())) {
            cpr.setAccepted(true);
            int problemPoints = cp.getPoint() != null ? cp.getPoint() : 0;
            cpr.setBestScore(Math.max(cpr.getBestScore() != null ? cpr.getBestScore() : 0, problemPoints));
        } else if (submission.getPassedCount() != null && submission.getTotalCount() != null && submission.getTotalCount() > 0) {
            int problemPoints = cp.getPoint() != null ? cp.getPoint() : 0;
            int partialScore = (submission.getPassedCount() * problemPoints) / submission.getTotalCount();
            cpr.setBestScore(Math.max(cpr.getBestScore() != null ? cpr.getBestScore() : 0, partialScore));
        }

        contestProblemResultRepository.save(cpr);
    }

    private void validateFinalResult(JudgeMessages.Result result, Submission submission) {
        boolean completed = result.status() == SubmissionStatus.COMPLETED;
        boolean failed = result.status() == SubmissionStatus.FAILED;
        boolean runtimeError = result.verdict() == Verdict.RUNTIME_ERROR;
        if ((!completed && !failed)
                || (completed && result.verdict() == null)
                || (failed && result.verdict() != null)
                || (failed && result.errorMessage() != null)
                || (!runtimeError && result.errorMessage() != null)
                || result.executionTimeMs() == null || result.executionTimeMs() < 0
                || result.totalCount() == null || !result.totalCount().equals(submission.getTotalCount())
                || result.passedCount() == null || result.passedCount() < 0
                || result.passedCount() > result.totalCount()
                || (result.verdict() == Verdict.ACCEPTED
                && !result.passedCount().equals(result.totalCount()))) {
            throw new IllegalArgumentException("Invalid final result");
        }
        if ((submission.getKind() == SubmissionKind.RUN && completed && result.cases() == null)
                || ((submission.getKind() == SubmissionKind.SUBMIT || failed) && result.cases() != null)) {
            throw new IllegalArgumentException("Invalid result cases");
        }
    }

    private boolean matchesStoredResult(JudgeMessages.Result result, Submission submission) {
        return submission.getStatus() == result.status()
                && submission.getVerdict() == result.verdict()
                && Objects.equals(submission.getExecutionTimeMs(), result.executionTimeMs())
                && Objects.equals(submission.getPassedCount(), result.passedCount())
                && Objects.equals(submission.getTotalCount(), result.totalCount())
                && Objects.equals(submission.getErrorMessage(), truncate(result.errorMessage()));
    }

    private String truncate(String value) {
        return value == null ? null : value.substring(0, Math.min(value.length(), MAX_ERROR_MESSAGE_LENGTH));
    }
}
