package com.shawnix.seeql.judge;

import com.shawnix.seeql.dto.request.submission.AiSqlRunRequest;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemDialectRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.service.MinioService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.ThreadLocalRandom;

@Service
@RequiredArgsConstructor
public class AiJudgeService {
    private final ProblemRepository problems;
    private final ProblemDialectRepository dialects;
    private final TestCaseRepository tests;
    private final MinioService minio;
    private final JudgeStorage storage;
    private final ConfirmedPublisher publisher;
    private final AiJudgeRequests requests;
    private final ObjectMapper mapper;
    @Value("${app.judge.ai-timeout-ms:45000}")
    private long timeoutMs;

    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public JudgeMessages.Result run(AiSqlRunRequest request) {
        Problem problem = problems.findByIdAndDeletedAtIsNull(request.problemId())
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        if (problem.getStatus() != QuestionStatus.PUBLISHED
                || problem.getVisibility() != ProblemVisibility.PUBLIC) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }
        if (problem.getQuestionType() != QuestionType.QUERY || problem.getTimeLimit() > 30_000) {
            throw new AppException(ErrorCode.UNSUPPORTED_JUDGING_QUESTION_TYPE);
        }

        var dialect = dialects.findByProblem_IdAndDialectAndIsActiveTrue(problem.getId(), request.dialect())
                .orElseThrow(() -> new AppException(ErrorCode.UNSUPPORTED_DIALECT_FOR_PROBLEM));
        if (dialect.getSchemaContentKey().isBlank() || dialect.getSolutionQueryKey().isBlank()) {
            throw new AppException(ErrorCode.INVALID_JUDGING_CONFIGURATION);
        }

        List<TestCase> selected = tests.findByDialect_IdAndIsSampleTrueOrderByOrderIndexAscIdAsc(dialect.getId());
        if (selected.isEmpty() || selected.size() > 100) {
            throw new AppException(ErrorCode.INVALID_JUDGING_CONFIGURATION);
        }

        long id = ThreadLocalRandom.current().nextLong(1, Long.MAX_VALUE);
        String prefix = "judge/runs/" + UUID.randomUUID() + "/";
        String sqlKey = prefix + "query.sql";
        var future = requests.register(id);
        try {
            minio.saveText(request.sql(), sqlKey);
            var job = JudgeMessages.Job.forSubmission(
                    id,
                    SubmissionKind.RUN,
                    request.dialect(),
                    problem.getQuestionType(),
                    sqlKey,
                    dialect.getSchemaContentKey(),
                    dialect.getSolutionQueryKey(),
                    selected,
                    problem.getTimeLimit()
            );
            String routing = "run." + request.dialect().name().toLowerCase();
            publisher.publishJob(routing, mapper.writeValueAsString(job), id);
            return future.get(timeoutMs, TimeUnit.MILLISECONDS);
        } catch (Exception e) {
            throw new IllegalStateException("AI SQL run failed or timed out", e);
        } finally {
            requests.remove(id);
            try {
                storage.deleteObjectsByPrefix(prefix);
            } catch (Exception ignored) {
                // Best-effort cleanup; periodic judge maintenance removes orphaned objects.
            }
        }
    }
}
