package com.shawnix.seeql.judge;

import com.shawnix.seeql.enums.*;
import java.util.List;

public final class JudgeMessages {
    private JudgeMessages() {}
    public record TestCase(Long id, String seedDataKey) {}
    public record Job(Long submissionId, SubmissionKind kind, SqlDialect dialect,
                      QuestionType questionType, String sqlQueryKey, String schemaKey,
                      String solutionQueryKey, List<TestCase> testCases, long timeLimitMs) {}
    public record ResultSet(List<String> columns, List<List<Object>> rows) {}
    public record Case(Long testCaseId, Verdict verdict, Long executionTimeMs,
                       ResultSet expectedOutput, ResultSet actualOutput, String errorMessage,
                       Integer errorLine) {}
    public record Result(Long submissionId, SubmissionStatus status, Verdict verdict,
                         Long executionTimeMs, Integer passedCount, Integer totalCount,
                         String errorMessage, List<Case> cases) {}
}

