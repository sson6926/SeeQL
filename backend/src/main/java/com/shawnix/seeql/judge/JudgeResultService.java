package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
@RequiredArgsConstructor
public class JudgeResultService {
    private static final int MAX_FAILURE_CODE_LENGTH = 50;
    private static final int MAX_ERROR_MESSAGE_LENGTH = 2_000;

    private final SubmissionRepository submissionRepository;
    private final SubmissionResultCache submissionResultCache;

    @Transactional
    public void apply(JudgeMessages.Result judgeResult) {
        if (judgeResult.submissionId() == null
                || judgeResult.kind() == null
                || judgeResult.status() == null) {
            throw new IllegalArgumentException("Missing result identity/status");
        }

        var optionalSubmission = submissionRepository.findByIdForUpdate(judgeResult.submissionId());
        if (optionalSubmission.isEmpty()) {
            return; // A late duplicate for an expired RUN.
        }

        Submission submission = optionalSubmission.get();
        if (submission.getKind() != judgeResult.kind()) {
            throw new IllegalArgumentException("Result kind mismatch");
        }
        if (submission.isTerminal()) {
            return; // First final result wins, including concurrent deliveries.
        }
        if (judgeResult.status() == SubmissionStatus.RUNNING) {
            submission.setStatus(SubmissionStatus.RUNNING);
            submissionResultCache.putAfterCommit(SubmissionResponse.from(submission, null));
            return;
        }

        validateFinalResult(judgeResult, submission);
        validateResultObjectKey(judgeResult, submission);

        submission.setStatus(judgeResult.status());
        submission.setVerdict(judgeResult.verdict());
        submission.setExecutionTimeMs(judgeResult.executionTimeMs());
        submission.setPassedCount(judgeResult.passedCount());
        submission.setFailureCode(truncate(judgeResult.failureCode(), MAX_FAILURE_CODE_LENGTH));
        submission.setErrorMessage(truncate(judgeResult.errorMessage(), MAX_ERROR_MESSAGE_LENGTH));
        submission.setErrorLine(judgeResult.errorLine());
        submission.setErrorColumn(judgeResult.errorColumn());
        submission.setResultKey(judgeResult.resultKey());
        submission.setFinishedAt(LocalDateTime.ofInstant(judgeResult.finishedAt(), ZoneOffset.UTC));
        submissionResultCache.putAfterCommit(
                SubmissionResponse.from(submission, null), submission.getResultKey());
    }

    private void validateFinalResult(JudgeMessages.Result judgeResult, Submission submission) {
        boolean isCompleted = judgeResult.status() == SubmissionStatus.COMPLETED;
        if ((!isCompleted && judgeResult.status() != SubmissionStatus.FAILED)
                || (isCompleted && (judgeResult.verdict() == null || judgeResult.failureCode() != null))
                || (!isCompleted && (judgeResult.verdict() != null || judgeResult.failureCode() == null))
                || judgeResult.finishedAt() == null
                || (judgeResult.errorLine() != null && judgeResult.errorLine() < 1)
                || (judgeResult.errorColumn() != null
                && (judgeResult.errorColumn() < 1 || judgeResult.errorLine() == null))
                || (judgeResult.executionTimeMs() != null && judgeResult.executionTimeMs() < 0)) {
            throw new IllegalArgumentException("Invalid result state");
        }
        if (isCompleted && (judgeResult.totalCount() == null
                || !judgeResult.totalCount().equals(submission.getTotalCount())
                || judgeResult.passedCount() == null
                || judgeResult.passedCount() < 0
                || judgeResult.passedCount() > judgeResult.totalCount()
                || (judgeResult.verdict() == Verdict.ACCEPTED
                && !judgeResult.passedCount().equals(judgeResult.totalCount())))) {
            throw new IllegalArgumentException("Invalid result counts");
        }
    }

    private void validateResultObjectKey(JudgeMessages.Result judgeResult, Submission submission) {
        String submissionObjectPrefix = submission.getSqlQueryKey()
                .substring(0, submission.getSqlQueryKey().lastIndexOf('/') + 1);
        if (judgeResult.resultKey() != null
                && (submission.getKind() != SubmissionKind.RUN
                || !judgeResult.resultKey().startsWith(submissionObjectPrefix + "results/")
                || !judgeResult.resultKey().matches(
                java.util.regex.Pattern.quote(submissionObjectPrefix) + "results/[a-f0-9-]{36}\\.json"
        ))) {
            throw new IllegalArgumentException("Invalid result object");
        }
    }

    private String truncate(String value, int maximumLength) {
        return value == null ? null : value.substring(0, Math.min(value.length(), maximumLength));
    }
}
