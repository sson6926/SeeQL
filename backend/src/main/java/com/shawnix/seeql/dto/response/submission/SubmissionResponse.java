package com.shawnix.seeql.dto.response.submission;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.*;
import java.time.LocalDateTime;
import java.util.List;
import com.shawnix.seeql.judge.JudgeMessages;
import com.shawnix.seeql.judge.JudgeSubmissionCache;

public record SubmissionResponse(Long id, Long userId, Long problemId, SubmissionKind kind,
        SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
        Integer passedCount, Integer totalCount, String errorMessage,
        LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases) {
    public static SubmissionResponse from(Submission submission, List<JudgeMessages.Case> runCases) {
        return new SubmissionResponse(
                submission.getId(),
                submission.getUser().getId(),
                submission.getProblem().getId(),
                submission.getKind(),
                submission.getDialect(),
                submission.getStatus(),
                submission.getVerdict(),
                submission.getExecutionTimeMs(),
                submission.getPassedCount(),
                submission.getTotalCount(),
                submission.getErrorMessage(),
                submission.getSubmittedAt(),
                submission.getFinishedAt(),
                runCases
        );
    }

    public static SubmissionResponse from(JudgeSubmissionCache cached) {
        return new SubmissionResponse(
                cached.submissionId(), cached.userId(), cached.problemId(), cached.kind(), cached.dialect(),
                cached.status(), cached.verdict(), cached.executionTimeMs(), cached.passedCount(),
                cached.totalCount(), cached.errorMessage(), cached.submittedAt(), cached.finishedAt(), cached.cases()
        );
    }
}
