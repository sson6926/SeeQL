package com.shawnix.seeql.judge;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class JudgeSubmissionCacheService {
    private static final String KEY_PREFIX = "judge:submission:";

    private final StringRedisTemplate redisTemplate;
    private final ObjectMapper objectMapper;

    @Value("${app.judge.active-cache-ttl-seconds:1800}")
    private long activeTtlSeconds;

    @Value("${app.judge.final-cache-ttl-seconds:3600}")
    private long finalTtlSeconds;

    public Optional<JudgeSubmissionCache> get(Long submissionId) {
        try {
            String value = redisTemplate.opsForValue().get(key(submissionId));
            return value == null
                    ? Optional.empty()
                    : Optional.of(objectMapper.readValue(value, JudgeSubmissionCache.class));
        } catch (Exception exception) {
            log.warn("Unable to read judge cache submissionId={}", submissionId, exception);
            return Optional.empty();
        }
    }

    public void putAfterCommit(JudgeSubmissionCache value) {
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            put(value);
            return;
        }
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                put(value);
            }
        });
    }

    public void put(JudgeSubmissionCache value) {
        try {
            long ttl = switch (value.status()) {
                case COMPLETED, FAILED -> finalTtlSeconds;
                default -> activeTtlSeconds;
            };
            redisTemplate.opsForValue().set(
                    key(value.submissionId()),
                    objectMapper.writeValueAsString(value),
                    Duration.ofSeconds(ttl)
            );
        } catch (Exception exception) {
            log.warn("Unable to write judge cache submissionId={}", value.submissionId(), exception);
        }
    }

    private String key(Long submissionId) {
        return KEY_PREFIX + submissionId;
    }
}
