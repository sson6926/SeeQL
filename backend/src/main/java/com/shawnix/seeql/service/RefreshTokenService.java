package com.shawnix.seeql.service;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.entity.RefreshToken;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.CustomUserDetailsService;
import com.shawnix.seeql.security.UserPrincipal;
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
    private final SecureRandom random = new SecureRandom();

    public RefreshTokenService(RefreshTokenRepository tokens, UserRepository users,
                               CustomUserDetailsService userDetails, Clock clock,
                               @Value("${app.auth.refresh-lifetime:P30D}") Duration lifetime) {
        if (lifetime.isNegative() || lifetime.isZero()) throw new IllegalArgumentException("Refresh lifetime must be positive");
        this.tokens = tokens;
        this.users = users;
        this.userDetails = userDetails;
        this.clock = clock;
        this.lifetime = lifetime;
    }

    // The user lock serializes login, rotation, logout and account revocation.
    @Transactional
    public Grant issue(UserPrincipal authenticated) {
        User user = users.findActiveForUpdate(authenticated.id())
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_CREDENTIALS));
        // A password change may have committed after AuthenticationManager checked it.
        if (!user.getPassword().equals(authenticated.password())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
        UserPrincipal principal = (UserPrincipal) userDetails.loadUserByUsername(user.getEmail());
        return create(principal, UUID.randomUUID().toString(), now().plus(lifetime));
    }

    @Transactional
    public Optional<Grant> rotate(String rawToken) {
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
            // Return failure; throwing here would roll back the reuse revocation.
            return Optional.empty();
        }
        UserPrincipal principal;
        try {
            principal = (UserPrincipal) userDetails.loadUserByUsername(user.get().getEmail());
        } catch (UsernameNotFoundException ex) {
            tokens.revokeFamily(token.getFamilyId(), now);
            return Optional.empty();
        }
        token.setUsedAt(now);
        // Every generation shares an absolute expiry: rotation cannot extend the session.
        return Optional.of(create(principal, token.getFamilyId(), token.getExpiresAt()));
    }

    @Transactional
    public void logout(String rawToken) {
        if (!validFormat(rawToken)) return;
        String hash = hash(rawToken);
        tokens.findOwner(hash).ifPresent(owner -> {
            if (users.findActiveForUpdate(owner).isPresent()) {
                tokens.findLockedByHash(hash).ifPresent(token -> tokens.revokeFamily(token.getFamilyId(), now()));
            }
        });
    }

    @Transactional
    public void logoutAll(Long userId) {
        if (users.findActiveForUpdate(userId).isPresent()) tokens.revokeAllForUser(userId, now());
    }

    private Grant create(UserPrincipal principal, String family, LocalDateTime expiresAt) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        RefreshToken token = new RefreshToken();
        token.setUserId(principal.id());
        token.setFamilyId(family);
        token.setTokenHash(hash(raw));
        token.setCreatedAt(now());
        token.setExpiresAt(expiresAt);
        tokens.save(token);
        return new Grant(principal, raw, expiresAt.atZone(ApplicationTime.ZONE).toInstant());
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
    public record Grant(UserPrincipal principal, String refreshToken, Instant expiresAt) {
        @Override public String toString() { return "Grant[redacted]"; }
    }
}
