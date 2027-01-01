package com.shawnix.seeql.security;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.Duration;
import java.time.Instant;
import java.util.Collection;

@Service
@Slf4j
public class SessionRevocationService {
    private static final String SESSION_KEY_PREFIX = "auth:revoked:session:";
    private static final String USER_KEY_PREFIX = "auth:revoked:user:";

    private final StringRedisTemplate redis;
    private final Duration ttl;

    @Autowired
    public SessionRevocationService(StringRedisTemplate redis, JwtService jwtService) {
        this.redis = redis;
        long expMs = jwtService != null ? jwtService.getExpirationMs() : 900_000L;
        this.ttl = Duration.ofMillis(Math.max(expMs + 5_000L, 60_000L));
    }

    public void revokeSessionAfterCommit(String familyId) {
        if (familyId == null || familyId.isBlank()) return;
        runAfterCommit(() -> revokeSessionNow(familyId));
    }

    public void revokeSessionsAfterCommit(Collection<String> familyIds) {
        if (familyIds == null || familyIds.isEmpty()) return;
        var copy = familyIds.stream().filter(id -> id != null && !id.isBlank()).distinct().toList();
        if (copy.isEmpty()) return;
        runAfterCommit(() -> copy.forEach(this::revokeSessionNow));
    }

    public void revokeUserBeforeAfterCommit(Long userId, Instant cutoff) {
        if (userId == null || cutoff == null) return;
        runAfterCommit(() -> revokeUserBeforeNow(userId, cutoff));
    }

    public void revokeSessionNow(String familyId) {
        if (redis == null || familyId == null || familyId.isBlank()) return;
        try {
            redis.opsForValue().set(SESSION_KEY_PREFIX + familyId, "1", ttl);
        } catch (RuntimeException ex) {
            log.warn("Failed to record revoked session {} in Redis", familyId, ex);
        }
    }

    public void revokeUserBeforeNow(Long userId, Instant cutoff) {
        if (redis == null || userId == null || cutoff == null) return;
        try {
            redis.opsForValue().set(USER_KEY_PREFIX + userId, String.valueOf(cutoff.getEpochSecond()), ttl);
        } catch (RuntimeException ex) {
            log.warn("Failed to record user {} revocation timestamp in Redis", userId, ex);
        }
    }

    public boolean isRevoked(Long userId, String sessionId, Instant issuedAt) {
        if (redis == null) return false;
        try {
            if (sessionId != null && !sessionId.isBlank()) {
                if (Boolean.TRUE.equals(redis.hasKey(SESSION_KEY_PREFIX + sessionId))) {
                    return true;
                }
            }
            if (userId != null && issuedAt != null) {
                String value = redis.opsForValue().get(USER_KEY_PREFIX + userId);
                if (value != null) {
                    long revokedBeforeSec = Long.parseLong(value);
                    if (issuedAt.getEpochSecond() <= revokedBeforeSec) {
                        return true;
                    }
                }
            }
            return false;
        } catch (RuntimeException ex) {
            log.warn("Failed to check session revocation in Redis for user {}", userId, ex);
            return false;
        }
    }

    private void runAfterCommit(Runnable action) {
        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            action.run();
            return;
        }
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCommit() {
                action.run();
            }
        });
    }
}
