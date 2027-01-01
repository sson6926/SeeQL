package com.shawnix.seeql.judge;

import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.entity.TestCase;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageProperties;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import java.util.regex.Pattern;

@Service
@Slf4j
public class ExpectedOutputPreparation {
    private static final Pattern SHA256 = Pattern.compile("[0-9a-f]{64}");

    private final RabbitTemplate rabbit;
    private final ObjectMapper mapper;
    private final boolean enabled;
    private final long timeoutMs;

    public ExpectedOutputPreparation(ConnectionFactory connection, ObjectMapper mapper,
                                     @Value("${app.judge.enabled:true}") boolean enabled,
                                     @Value("${app.judge.preparation-timeout-ms:45000}") long timeoutMs) {
        this.rabbit = new RabbitTemplate(connection);
        this.rabbit.setReplyTimeout(timeoutMs);
        this.mapper = mapper;
        this.enabled = enabled;
        this.timeoutMs = timeoutMs;
    }

    @PreDestroy
    void close() {
        rabbit.destroy();
    }

    public boolean isEnabled() {
        return enabled;
    }

    public int refresh(ProblemDialect dialect, List<TestCase> tests) {
        if (!enabled || dialect.getProblem().getQuestionType() != QuestionType.QUERY
                || dialect.getSchemaContentKey().isBlank() || dialect.getSolutionQueryKey().isBlank()) {
            // Edits to an incomplete or offline configuration cannot reuse previous answers.
            tests.forEach(test -> {
                test.setExpectedHash(null);
                test.setExpectedOutputKey(null);
            });
            return 0;
        }
        if (tests.isEmpty()) {
            return 0;
        }

        String engine = dialect.getDialect().name().toLowerCase(Locale.ROOT);
        String prefix = "problems/" + dialect.getProblem().getId() + "/dialects/" + engine
                + "/expected/" + UUID.randomUUID() + "/";
        var cases = tests.stream()
                .map(test -> new JudgeMessages.PreparationCase(test.getId(), test.getSeedDataKey(),
                        Boolean.TRUE.equals(test.getIsSample())))
                .toList();
        long jobId = ThreadLocalRandom.current().nextLong(1, Long.MAX_VALUE);
        var job = new JudgeMessages.PreparationJob(jobId, dialect.getSchemaContentKey(),
                dialect.getSolutionQueryKey(), cases, dialect.getProblem().getTimeLimit(), timeoutMs, prefix);
        var result = execute(job, engine);
        if (result.cases() == null) {
            String target = result.failedCaseId() == null ? "schema" : "test case " + result.failedCaseId();
            throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,
                    "Could not generate expected output for " + target + " (" + engine + ")");
        }

        var outputs = new HashMap<Long, JudgeMessages.PreparedCase>();
        for (var prepared : result.cases()) {
            if (prepared.expectedHash() == null || !SHA256.matcher(prepared.expectedHash()).matches()
                    || outputs.putIfAbsent(prepared.id(), prepared) != null) {
                throw unavailable();
            }
        }
        if (outputs.size() != cases.size()) {
            throw unavailable();
        }
        for (TestCase test : tests) {
            var output = outputs.get(test.getId());
            if (output == null) {
                throw unavailable();
            }
            String key = output.expectedOutputKey();
            if (Boolean.TRUE.equals(test.getIsSample())) {
                if (key == null || !key.startsWith(prefix) || !key.endsWith("/" + test.getId() + ".json")) {
                    throw unavailable();
                }
            } else if (key != null) {
                throw unavailable();
            }
            test.setExpectedHash(output.expectedHash());
            test.setExpectedOutputKey(key);
        }
        return tests.size();
    }

    private JudgeMessages.PreparationResult execute(JudgeMessages.PreparationJob job, String engine) {
        var properties = new MessageProperties();
        properties.setType("JudgePreparation");
        properties.setContentType(MessageProperties.CONTENT_TYPE_JSON);
        properties.setExpiration(Long.toString(timeoutMs));
        try {
            var request = new Message(mapper.writeValueAsBytes(job), properties);
            Message reply = rabbit.sendAndReceive("judge.jobs", "run." + engine, request);
            if (reply != null) {
                return mapper.readValue(reply.getBody(), JudgeMessages.PreparationResult.class);
            }
        } catch (RuntimeException exception) {
            log.warn("Expected output job failed id={}", job.submissionId(), exception);
        }
        throw unavailable();
    }

    private AppException unavailable() {
        return new AppException(ErrorCode.EXPECTED_OUTPUT_PREPARATION_UNAVAILABLE);
    }
}
