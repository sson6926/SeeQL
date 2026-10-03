package com.shawnix.seeql.dto.response.submission;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.*;
import java.time.LocalDateTime;
import tools.jackson.databind.JsonNode;

public record SubmissionResponse(Long id, Long userId, Long problemId, SubmissionKind kind,
        SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
        Integer passedCount, Integer totalCount, String failureCode, String errorMessage,
        Integer errorLine, Integer errorColumn, LocalDateTime submittedAt, LocalDateTime finishedAt,
        JsonNode cases) {
    public SubmissionResponse withCases(JsonNode runCases) {
        return new SubmissionResponse(id, userId, problemId, kind, dialect, status, verdict,
                executionTimeMs, passedCount, totalCount, failureCode, errorMessage,
                errorLine, errorColumn, submittedAt, finishedAt, runCases);
    }

    public static SubmissionResponse from(Submission submission, JsonNode runCases) {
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
                submission.getFailureCode(),
                submission.getErrorMessage(),
                submission.getErrorLine(),
                submission.getErrorColumn(),
                submission.getSubmittedAt(),
                submission.getFinishedAt(),
                runCases
        );
    }
}
