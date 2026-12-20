package com.shawnix.seeql.judge;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.SubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class SubmissionRateLimiter {
    private final StringRedisTemplate stringRedisTemplate;
    private final SubmissionRepository submissionRepository;

    @Value("${app.judge.rate-per-minute:20}")
    private int requestsPerMinuteLimit;

    private static final DefaultRedisScript<Long> INCREMENT_WITH_EXPIRY_SCRIPT = new DefaultRedisScript<>(
            "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],60) end; return n", Long.class);

    public void enforceRateLimit(Long userId) {
        Long requestCount;
        try {
            requestCount = stringRedisTemplate.execute(
                    INCREMENT_WITH_EXPIRY_SCRIPT,
                    List.of("judge:rate:" + userId)
            );
        } catch (org.springframework.data.redis.RedisConnectionFailureException |
                 org.springframework.dao.QueryTimeoutException exception) {
            // Caller holds the user's DB row lock: fallback is safe across backend replicas.
            requestCount = submissionRepository.countByUser_IdAndSubmittedAtAfter(userId,
                    LocalDateTime.now(ApplicationTime.ZONE).minusMinutes(1)) + 1;
        }
        if (requestCount == null || requestCount > requestsPerMinuteLimit) {
            throw new AppException(ErrorCode.SUBMISSION_RATE_LIMITED);
        }
    }
}
