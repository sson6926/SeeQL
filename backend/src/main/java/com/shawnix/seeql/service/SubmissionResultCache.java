package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class SubmissionResultCache {
    private static final Duration ACTIVE_TTL = Duration.ofMinutes(1);
    private static final Duration FINISHED_TTL = Duration.ofMinutes(10);
    private static final DefaultRedisScript<Long> PUT_IF_NOT_OLDER = new DefaultRedisScript<>(
            "local current=redis.call('GET',KEYS[2]); "
                    + "if current and tonumber(current)>tonumber(ARGV[1]) then return 0 end; "
                    + "redis.call('SET',KEYS[1],ARGV[2],'PX',ARGV[3]); "
                    + "redis.call('SET',KEYS[2],ARGV[1],'PX',ARGV[3]); return 1",
            Long.class);

    private final StringRedisTemplate redis;
    private final ObjectMapper objectMapper;
    private final MinioService minioService;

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
            Duration ttl = finished ? FINISHED_TTL : ACTIVE_TTL;
            redis.execute(PUT_IF_NOT_OLDER, List.of(key(response.id()), rankKey(response.id())),
                    String.valueOf(statusRank(response.status())), objectMapper.writeValueAsString(response),
                    String.valueOf(ttl.toMillis()));
        } catch (RuntimeException exception) {
            log.warn("Submission cache write failed for {}", response.id(), exception);
        }
    }

    public void putAfterCommit(SubmissionResponse response) {
        putAfterCommit(response, null);
    }

    public void putAfterCommit(SubmissionResponse response, String runResultKey) {
        Runnable write = () -> {
            if (response.kind() == SubmissionKind.RUN && runResultKey != null) {
                try {
                    var cases = objectMapper.readTree(minioService.readText(runResultKey)).get("cases");
                    put(response.withCases(cases));
                } catch (RuntimeException exception) {
                    log.warn("Cannot cache detailed RUN result for {}", response.id(), exception);
                    evict(response.id());
                }
            } else {
                put(response);
            }
        };
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            write.run();
            return;
        }
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                write.run();
            }
        });
    }

    public void evictAfterCommit(Long id) {
        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        evict(id);
                    }
                });
    }

    private void evict(Long id) {
        try {
            redis.delete(List.of(key(id), rankKey(id)));
        } catch (RuntimeException exception) {
            log.warn("Submission cache eviction failed for {}", id, exception);
        }
    }

    private int statusRank(SubmissionStatus status) {
        return switch (status) {
            case PENDING -> 0;
            case RUNNING -> 1;
            case COMPLETED, FAILED -> 2;
        };
    }

    private String key(Long id) {
        return "submission:result:v2:" + id;
    }

    private String rankKey(Long id) {
        return "submission:result:rank:v2:" + id;
    }
}
