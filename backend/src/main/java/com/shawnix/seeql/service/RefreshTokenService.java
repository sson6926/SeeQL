package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.auth.UserSessionResponse;
import com.shawnix.seeql.entity.RefreshToken;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.ClientMetadata;
import com.shawnix.seeql.security.CustomUserDetailsService;
import com.shawnix.seeql.security.SessionRevocationService;
import com.shawnix.seeql.security.UserAgentParser;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.util.ApplicationTime;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.*;
import java.util.*;

@Service
public class RefreshTokenService {
    private final RefreshTokenRepository tokens;
    private final UserRepository users;
    private final CustomUserDetailsService userDetails;
    private final Clock clock;
    private final Duration lifetime;
    private final SessionRevocationService revocationService;
    private final SecureRandom random = new SecureRandom();

    public RefreshTokenService(RefreshTokenRepository tokens, UserRepository users,
                               CustomUserDetailsService userDetails, Clock clock,
                               Duration lifetime) {
        this(tokens, users, userDetails, clock, lifetime, null);
    }

    @Autowired
    public RefreshTokenService(RefreshTokenRepository tokens, UserRepository users,
                               CustomUserDetailsService userDetails, Clock clock,
                               @Value("${app.auth.refresh-lifetime:P30D}") Duration lifetime,
                               SessionRevocationService revocationService) {
        if (lifetime.isNegative() || lifetime.isZero()) throw new IllegalArgumentException("Refresh lifetime must be positive");
        this.tokens = tokens;
        this.users = users;
        this.userDetails = userDetails;
        this.clock = clock;
        this.lifetime = lifetime;
        this.revocationService = revocationService;
    }

    @Transactional
    public Grant issue(UserPrincipal authenticated) {
        return issue(authenticated, ClientMetadata.empty());
    }

    // The user lock serializes login, rotation, logout and account revocation.
    @Transactional
    public Grant issue(UserPrincipal authenticated, ClientMetadata metadata) {
        User user = users.findActiveForUpdate(authenticated.id())
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_CREDENTIALS));
        // A password change may have committed after AuthenticationManager checked it.
        if (!user.getPassword().equals(authenticated.password())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
        UserPrincipal principal = (UserPrincipal) userDetails.loadUserByUsername(user.getEmail());
        LocalDateTime now = now();
        return create(principal, UUID.randomUUID().toString(), now, now.plus(lifetime), metadata);
    }

    @Transactional
    public Grant issueForUserId(Long userId, ClientMetadata metadata) {
        User user = users.findActiveForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        UserPrincipal principal = (UserPrincipal) userDetails.loadUserByUsername(user.getEmail());
        LocalDateTime now = now();
        return create(principal, UUID.randomUUID().toString(), now, now.plus(lifetime), metadata);
    }

    @Transactional
    public Optional<Grant> rotate(String rawToken) {
        return rotate(rawToken, ClientMetadata.empty());
    }

    @Transactional
    public Optional<Grant> rotate(String rawToken, ClientMetadata metadata) {
        if (!validFormat(rawToken)) return Optional.empty();
        String hash = hash(rawToken);
        Optional<Long> owner = tokens.findOwner(hash);
        if (owner.isEmpty()) return Optional.empty();
        Optional<User> user = users.findActiveForUpdate(owner.get());
        if (user.isEmpty()) return Optional.empty();
        Optional<RefreshToken> found = tokens.findLockedByHash(hash);
        if (found.isEmpty()) return Optional.empty();
        RefreshToken token = found.get();
        LocalDateTime now = now();
        if (!token.getExpiresAt().isAfter(now)) return Optional.empty();
        if (token.getUsedAt() != null || token.getRevokedAt() != null) {
            tokens.revokeFamily(token.getFamilyId(), now);
            revokeSessionInCache(token.getFamilyId());
            // Return failure; throwing here would roll back the reuse revocation.
            return Optional.empty();
        }
        UserPrincipal principal;
        try {
            principal = (UserPrincipal) userDetails.loadUserByUsername(user.get().getEmail());
        } catch (UsernameNotFoundException ex) {
            tokens.revokeFamily(token.getFamilyId(), now);
            revokeSessionInCache(token.getFamilyId());
            return Optional.empty();
        }
        token.setUsedAt(now);
        ClientMetadata mergedMetadata = new ClientMetadata(
                metadata != null && metadata.ipAddress() != null ? metadata.ipAddress() : token.getIpAddress(),
                metadata != null && metadata.userAgent() != null ? metadata.userAgent() : token.getUserAgent()
        );
        LocalDateTime startedAt = token.getSessionStartedAt() != null ? token.getSessionStartedAt() : token.getCreatedAt();
        // Every generation shares an absolute expiry: rotation cannot extend the session.
        return Optional.of(create(principal, token.getFamilyId(), startedAt, token.getExpiresAt(), mergedMetadata));
    }

    @Transactional(readOnly = true)
    public Optional<String> resolveCurrentFamilyId(Long userId, String rawToken) {
        if (userId == null || !validFormat(rawToken)) return Optional.empty();
        return tokens.findActiveFamilyIdByHash(hash(rawToken), userId, now());
    }

    @Transactional(readOnly = true)
    public List<UserSessionResponse> listActiveSessions(Long userId, String currentFamilyId) {
        LocalDateTime now = now();
        List<RefreshToken> activeTokens = tokens.findActiveSessionsByUserId(userId, now);
        Map<String, RefreshToken> latestByFamily = new LinkedHashMap<>();
        for (RefreshToken token : activeTokens) {
            latestByFamily.putIfAbsent(token.getFamilyId(), token);
        }
        return latestByFamily.values().stream()
                .map(token -> {
                    var parsed = UserAgentParser.parse(token.getUserAgent());
                    boolean isCurrent = currentFamilyId != null && currentFamilyId.equals(token.getFamilyId());
                    LocalDateTime startedAt = token.getSessionStartedAt() != null ? token.getSessionStartedAt() : token.getCreatedAt();
                    LocalDateTime lastActiveAt = token.getLastActiveAt() != null ? token.getLastActiveAt() : token.getCreatedAt();
                    return new UserSessionResponse(
                            token.getFamilyId(),
                            isCurrent,
                            parsed.browser(),
                            parsed.os(),
                            parsed.deviceType(),
                            token.getIpAddress(),
                            startedAt,
                            lastActiveAt,
                            token.getExpiresAt()
                    );
                })
                .sorted(Comparator
                        .comparing(UserSessionResponse::current).reversed()
                        .thenComparing(UserSessionResponse::lastActiveAt, Comparator.nullsLast(Comparator.reverseOrder())))
                .toList();
    }

    @Transactional
    public void revokeSession(Long userId, String familyId) {
        if (familyId == null || familyId.isBlank()) {
            throw new AppException(ErrorCode.SESSION_NOT_FOUND);
        }
        users.findActiveForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        int updated = tokens.revokeFamilyForUser(userId, familyId.trim(), now());
        if (updated == 0) {
            throw new AppException(ErrorCode.SESSION_NOT_FOUND);
        }
        revokeSessionInCache(familyId.trim());
    }

    @Transactional
    public int revokeOtherSessions(Long userId, String currentFamilyId) {
        users.findActiveForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        LocalDateTime now = now();
        if (currentFamilyId == null || currentFamilyId.isBlank()) {
            List<String> allFamilies = tokens.findActiveFamilyIdsByUserId(userId, now);
            tokens.revokeAllForUser(userId, now);
            revokeSessionsInCache(allFamilies);
            revokeUserBeforeInCache(userId);
            return allFamilies.size();
        }
        List<String> otherFamilies = tokens.findActiveFamilyIdsByUserIdExcluding(userId, currentFamilyId, now);
        if (otherFamilies.isEmpty()) {
            return 0;
        }
        tokens.revokeOtherFamiliesForUser(userId, currentFamilyId, now);
        revokeSessionsInCache(otherFamilies);
        return otherFamilies.size();
    }

    @Transactional(readOnly = true)
    public List<String> findActiveFamilyIds(Long userId) {
        return tokens.findActiveFamilyIdsByUserId(userId, now());
    }

    @Transactional
    public void logout(String rawToken) {
        if (!validFormat(rawToken)) return;
        String hash = hash(rawToken);
        tokens.findOwner(hash).ifPresent(owner -> {
            if (users.findActiveForUpdate(owner).isPresent()) {
                tokens.findLockedByHash(hash).ifPresent(token -> {
                    tokens.revokeFamily(token.getFamilyId(), now());
                    revokeSessionInCache(token.getFamilyId());
                });
            }
        });
    }

    @Transactional
    public void logoutAll(Long userId) {
        if (users.findActiveForUpdate(userId).isPresent()) {
            LocalDateTime now = now();
            List<String> activeFamilies = tokens.findActiveFamilyIdsByUserId(userId, now);
            tokens.revokeAllForUser(userId, now);
            revokeSessionsInCache(activeFamilies);
            revokeUserBeforeInCache(userId);
        }
    }

    public void revokeFamiliesInCache(Collection<String> familyIds) {
        revokeSessionsInCache(familyIds);
    }

    private Grant create(UserPrincipal principal, String family, LocalDateTime sessionStartedAt,
                         LocalDateTime expiresAt, ClientMetadata metadata) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        LocalDateTime now = now();
        RefreshToken token = new RefreshToken();
        token.setUserId(principal.id());
        token.setFamilyId(family);
        if (metadata != null) {
            token.setIpAddress(metadata.ipAddress());
            token.setUserAgent(metadata.userAgent());
        }
        token.setTokenHash(hash(raw));
        token.setCreatedAt(now);
        token.setSessionStartedAt(sessionStartedAt != null ? sessionStartedAt : now);
        token.setLastActiveAt(now);
        token.setExpiresAt(expiresAt);
        tokens.save(token);
        return new Grant(principal, raw, family, expiresAt.atZone(ApplicationTime.ZONE).toInstant());
    }

    private void revokeSessionInCache(String familyId) {
        if (revocationService != null) {
            revocationService.revokeSessionAfterCommit(familyId);
        }
    }

    private void revokeSessionsInCache(Collection<String> familyIds) {
        if (revocationService != null) {
            revocationService.revokeSessionsAfterCommit(familyIds);
        }
    }

    private void revokeUserBeforeInCache(Long userId) {
        if (revocationService != null) {
            revocationService.revokeUserBeforeAfterCommit(userId, clock.instant());
        }
    }

    private LocalDateTime now() {
        return LocalDateTime.ofInstant(clock.instant(), ApplicationTime.ZONE).truncatedTo(java.time.temporal.ChronoUnit.MICROS);
    }

    private boolean validFormat(String token) {
        return token != null && token.matches("[A-Za-z0-9_-]{43}");
    }

    private String hash(String token) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(StandardCharsets.US_ASCII)));
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is unavailable", ex);
        }
    }

    // Internal only: never serialize or log this value (it contains credentials).
    public record Grant(UserPrincipal principal, String refreshToken, String familyId, Instant expiresAt) {
        @Override public String toString() { return "Grant[redacted]"; }
    }
}
