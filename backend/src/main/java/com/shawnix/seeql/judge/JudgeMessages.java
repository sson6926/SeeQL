package com.shawnix.seeql.judge;

import com.shawnix.seeql.enums.*;
import java.time.Instant;
import java.util.List;

public final class JudgeMessages {
    private JudgeMessages() {}
    public record Test(Long id, String seedDataKey, boolean isSample) {}
    public record Job(SubmissionKind kind, Long submissionId, Long userId, Long problemId,
                      SqlDialect dialect, QuestionType questionType, String sqlQueryKey,
                      String schemaKey, String solutionQueryKey, List<Test> testCases,
                      long timeLimitMs, Instant createdAt) {}
    public record Result(SubmissionKind kind, Long submissionId, SubmissionStatus status,
                         Verdict verdict, Long executionTimeMs, Integer passedCount,
                         Integer totalCount, String resultKey, String failureCode,
                         String errorMessage, Integer errorLine, Integer errorColumn, Instant finishedAt) {}
}

