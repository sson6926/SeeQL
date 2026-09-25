package com.shawnix.seeql.judge;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.*;
import java.time.LocalDateTime;
import java.util.List;

public record JudgeSubmissionCache(
        Long submissionId,
        Long userId,
        Long problemId,
        SubmissionKind kind,
        SqlDialect dialect,
        SubmissionStatus status,
        Verdict verdict,
        Long executionTimeMs,
        Integer passedCount,
        Integer totalCount,
        String errorMessage,
        LocalDateTime submittedAt,
        LocalDateTime finishedAt,
        List<JudgeMessages.Case> cases
) {
    public static JudgeSubmissionCache from(Submission submission, List<JudgeMessages.Case> cases) {
        return new JudgeSubmissionCache(
                submission.getId(), submission.getUser().getId(), submission.getProblem().getId(),
                submission.getKind(), submission.getDialect(), submission.getStatus(),
                submission.getVerdict(), submission.getExecutionTimeMs(), submission.getPassedCount(),
                submission.getTotalCount(), submission.getErrorMessage(), submission.getSubmittedAt(),
                submission.getFinishedAt(), cases
        );
    }
}
