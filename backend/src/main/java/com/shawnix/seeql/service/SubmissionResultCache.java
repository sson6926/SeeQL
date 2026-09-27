package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionStatus;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.time.Duration;

@Component
@RequiredArgsConstructor
@Slf4j
public class SubmissionResultCache {
    private static final Duration ACTIVE_TTL = Duration.ofSeconds(2);
    private static final Duration FINISHED_TTL = Duration.ofMinutes(10);

    private final StringRedisTemplate redis;
    private final ObjectMapper objectMapper;

    public SubmissionResponse get(Long id) {
        try {
            String value = redis.opsForValue().get(key(id));
            return value == null ? null : objectMapper.readValue(value, SubmissionResponse.class);
        } catch (RuntimeException exception) {
            log.warn("Submission cache read failed for {}", id, exception);
            return null;
        }
    }

    public void put(SubmissionResponse response) {
        try {
            boolean finished = response.status() == SubmissionStatus.COMPLETED
                    || response.status() == SubmissionStatus.FAILED;
            redis.opsForValue().set(key(response.id()), objectMapper.writeValueAsString(response),
                    finished ? FINISHED_TTL : ACTIVE_TTL);
        } catch (RuntimeException exception) {
            log.warn("Submission cache write failed for {}", response.id(), exception);
        }
    }

    public void evictAfterCommit(Long id) {
        org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(
                new org.springframework.transaction.support.TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        try {
                            redis.delete(key(id));
                        } catch (RuntimeException exception) {
                            log.warn("Submission cache eviction failed for {}", id, exception);
                        }
                    }
                });
    }

    private String key(Long id) {
        return "submission:result:v1:" + id;
    }
}
