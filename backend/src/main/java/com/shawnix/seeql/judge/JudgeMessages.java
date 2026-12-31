package com.shawnix.seeql.judge;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.shawnix.seeql.enums.*;
import com.shawnix.seeql.entity.TestCase;
import java.util.List;

public final class JudgeMessages {
    private JudgeMessages() {}
    public record JobCase(
            Long id,
            String seedDataKey,
            @JsonInclude(JsonInclude.Include.NON_NULL) String expectedHash,
            @JsonInclude(JsonInclude.Include.NON_NULL) String expectedOutputKey
    ) {}
    public record Job(Long submissionId, SubmissionKind kind, SqlDialect dialect,
                      QuestionType questionType, String sqlQueryKey, String schemaKey,
                      @JsonInclude(JsonInclude.Include.NON_NULL) String solutionQueryKey,
                      List<JobCase> testCases, long timeLimitMs) {
        public static Job forSubmission(long id, SubmissionKind kind, SqlDialect dialect,
                                        QuestionType questionType, String sqlKey, String schemaKey,
                                        String solutionKey, List<TestCase> tests, long timeLimitMs) {
            boolean run = kind == SubmissionKind.RUN;
            boolean useHashes = tests.stream().allMatch(test -> test.getExpectedHash() != null
                    && (!run || test.getExpectedOutputKey() != null));
            List<JobCase> cases = tests.stream()
                    .map(test -> new JobCase(test.getId(), test.getSeedDataKey(),
                            useHashes ? test.getExpectedHash() : null,
                            useHashes && run ? test.getExpectedOutputKey() : null))
                    .toList();
            return new Job(id, kind, dialect, questionType, sqlKey, schemaKey,
                    useHashes ? null : solutionKey, cases, timeLimitMs);
        }
    }

    public record PreparationCase(Long id, String seedDataKey, boolean saveOutput) {}
    public record PreparationJob(long submissionId, String schemaKey, String solutionQueryKey,
                                 List<PreparationCase> testCases, long timeLimitMs, long budgetMs,
                                 String outputPrefix) {}
    public record PreparedCase(Long id, String expectedHash, String expectedOutputKey) {}
    public record PreparationResult(List<PreparedCase> cases, Long failedCaseId) {}
    public record ResultSet(List<String> columns, List<List<Object>> rows) {}
    public record Case(Long testCaseId, Verdict verdict, Long executionTimeMs,
                       ResultSet expectedOutput, ResultSet actualOutput, String errorMessage) {}
    public record Result(Long submissionId, SubmissionStatus status, Verdict verdict,
                         Long executionTimeMs, Integer passedCount, Integer totalCount,
                         String errorMessage, List<Case> cases) {}
}

