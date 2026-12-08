package com.shawnix.seeql.dto.response.submission;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.*;
import java.time.LocalDateTime;
import java.util.List;
import com.shawnix.seeql.judge.JudgeMessages;

public record SubmissionResponse(Long id, Long userId, String userName, Long problemId, String problemTitle, Long contestProblemId, SubmissionKind kind,
        SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
        Integer passedCount, Integer totalCount, String errorMessage,
        LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases, String sql) {

    public SubmissionResponse(Long id, Long userId, Long problemId, SubmissionKind kind,
            SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
            Integer passedCount, Integer totalCount, String errorMessage,
            LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases) {
        this(id, userId, null, problemId, null, null, kind, dialect, status, verdict, executionTimeMs, passedCount, totalCount, errorMessage, submittedAt, finishedAt, cases, null);
    }

    public SubmissionResponse(Long id, Long userId, String userName, Long problemId, SubmissionKind kind,
            SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
            Integer passedCount, Integer totalCount, String errorMessage,
            LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases) {
        this(id, userId, userName, problemId, null, null, kind, dialect, status, verdict, executionTimeMs, passedCount, totalCount, errorMessage, submittedAt, finishedAt, cases, null);
    }

    public SubmissionResponse(Long id, Long userId, String userName, Long problemId, SubmissionKind kind,
            SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
            Integer passedCount, Integer totalCount, String errorMessage,
            LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases, String sql) {
        this(id, userId, userName, problemId, null, null, kind, dialect, status, verdict, executionTimeMs, passedCount, totalCount, errorMessage, submittedAt, finishedAt, cases, sql);
    }

    public SubmissionResponse(Long id, Long userId, String userName, Long problemId, Long contestProblemId, SubmissionKind kind,
            SqlDialect dialect, SubmissionStatus status, Verdict verdict, Long executionTimeMs,
            Integer passedCount, Integer totalCount, String errorMessage,
            LocalDateTime submittedAt, LocalDateTime finishedAt, List<JudgeMessages.Case> cases, String sql) {
        this(id, userId, userName, problemId, null, contestProblemId, kind, dialect, status, verdict, executionTimeMs, passedCount, totalCount, errorMessage, submittedAt, finishedAt, cases, sql);
    }

    public static SubmissionResponse from(Submission submission, List<JudgeMessages.Case> runCases) {
        return from(submission, runCases, null);
    }

    public static SubmissionResponse from(Submission submission, List<JudgeMessages.Case> runCases, String sql) {
        return new SubmissionResponse(
                submission.getId(),
                submission.getUser() != null ? submission.getUser().getId() : null,
                submission.getUser() != null ? submission.getUser().getName() : null,
                submission.getProblem() != null ? submission.getProblem().getId() : null,
                submission.getProblem() != null ? submission.getProblem().getTitle() : null,
                submission.getContestProblem() != null ? submission.getContestProblem().getId() : null,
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
                runCases,
                sql
        );
    }
}
