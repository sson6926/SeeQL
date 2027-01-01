package com.shawnix.seeql;

import com.shawnix.seeql.entity.RefreshToken;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.CustomUserDetailsService;
import com.shawnix.seeql.security.JwtService;
import com.shawnix.seeql.security.SessionRevocationService;
import com.shawnix.seeql.security.UserAgentParser;
import com.shawnix.seeql.service.RefreshTokenService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ValueOperations;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class UserSessionManagementTests {
    private RefreshTokenRepository tokens;
    private UserRepository users;
    private CustomUserDetailsService userDetails;
    private SessionRevocationService revocationService;
    private RefreshTokenService service;

    @BeforeEach
    void setUp() {
        tokens = mock(RefreshTokenRepository.class);
        users = mock(UserRepository.class);
        userDetails = mock(CustomUserDetailsService.class);
        revocationService = mock(SessionRevocationService.class);
        Clock fixedClock = Clock.fixed(Instant.parse("2027-01-01T12:00:00Z"), ZoneOffset.UTC);
        service = new RefreshTokenService(tokens, users, userDetails, fixedClock, Duration.ofDays(30), revocationService);
    }

    @Test
    void listsActiveSessionsWithCurrentFirstAndParsedUserAgents() {
        RefreshToken mobile = new RefreshToken();
        mobile.setUserId(10L);
        mobile.setFamilyId("fam-mobile");
        mobile.setIpAddress("113.161.10.2");
        mobile.setUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1");
        mobile.setCreatedAt(LocalDateTime.of(2027, 1, 1, 18, 0));
        mobile.setSessionStartedAt(LocalDateTime.of(2027, 1, 1, 17, 0));
        mobile.setLastActiveAt(LocalDateTime.of(2027, 1, 1, 18, 55));
        mobile.setExpiresAt(LocalDateTime.of(2027, 1, 31, 17, 0));

        RefreshToken desktop = new RefreshToken();
        desktop.setUserId(10L);
        desktop.setFamilyId("fam-desktop");
        desktop.setIpAddress("192.168.1.5");
        desktop.setUserAgent("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36");
        desktop.setCreatedAt(LocalDateTime.of(2027, 1, 1, 16, 0));
        desktop.setSessionStartedAt(LocalDateTime.of(2027, 1, 1, 16, 0));
        desktop.setLastActiveAt(LocalDateTime.of(2027, 1, 1, 18, 0));
        desktop.setExpiresAt(LocalDateTime.of(2027, 1, 31, 16, 0));

        when(tokens.findActiveSessionsByUserId(eq(10L), any())).thenReturn(List.of(mobile, desktop));

        var sessions = service.listActiveSessions(10L, "fam-desktop");

        assertThat(sessions).hasSize(2);
        assertThat(sessions.get(0).familyId()).isEqualTo("fam-desktop");
        assertThat(sessions.get(0).current()).isTrue();
        assertThat(sessions.get(0).browser()).isEqualTo("Chrome");
        assertThat(sessions.get(0).os()).isEqualTo("Linux");
        assertThat(sessions.get(0).deviceType()).isEqualTo("DESKTOP");

        assertThat(sessions.get(1).familyId()).isEqualTo("fam-mobile");
        assertThat(sessions.get(1).current()).isFalse();
        assertThat(sessions.get(1).browser()).isEqualTo("Safari");
        assertThat(sessions.get(1).os()).isEqualTo("iOS");
        assertThat(sessions.get(1).deviceType()).isEqualTo("MOBILE");
    }

    @Test
    void revokeSingleSessionThrowsWhenNotFoundAndRevokesInCacheWhenFound() {
        when(users.findActiveForUpdate(10L)).thenReturn(Optional.of(User.builder().id(10L).build()));
        when(tokens.revokeFamilyForUser(eq(10L), eq("missing"), any())).thenReturn(0);
        when(tokens.revokeFamilyForUser(eq(10L), eq("fam-other"), any())).thenReturn(1);

        assertThatThrownBy(() -> service.revokeSession(10L, "missing"))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.SESSION_NOT_FOUND));

        service.revokeSession(10L, "fam-other");
        verify(revocationService).revokeSessionAfterCommit("fam-other");
    }

    @Test
    void revokeOtherSessionsKeepsCurrentAndRevokesOthersInCache() {
        when(users.findActiveForUpdate(10L)).thenReturn(Optional.of(User.builder().id(10L).build()));
        when(tokens.findActiveFamilyIdsByUserIdExcluding(eq(10L), eq("fam-current"), any()))
                .thenReturn(List.of("fam-1", "fam-2"));

        int revoked = service.revokeOtherSessions(10L, "fam-current");

        assertThat(revoked).isEqualTo(2);
        verify(tokens).revokeOtherFamiliesForUser(eq(10L), eq("fam-current"), any());
        verify(revocationService).revokeSessionsAfterCommit(List.of("fam-1", "fam-2"));
    }

    @Test
    void sessionRevocationServiceChecksSessionIdAndFailsOpenOnRedisError() {
        StringRedisTemplate redis = mock(StringRedisTemplate.class);
        @SuppressWarnings("unchecked")
        ValueOperations<String, String> valueOps = mock(ValueOperations.class);
        when(redis.opsForValue()).thenReturn(valueOps);
        JwtService jwt = mock(JwtService.class);
        when(jwt.getExpirationMs()).thenReturn(900_000L);

        var cache = new SessionRevocationService(redis, jwt);

        when(redis.hasKey("auth:revoked:session:fam-1")).thenReturn(true);
        assertThat(cache.isRevoked(10L, "fam-1", Instant.now())).isTrue();

        when(redis.hasKey("auth:revoked:session:fam-2")).thenReturn(false);
        when(valueOps.get("auth:revoked:user:10")).thenReturn("1700000100");
        assertThat(cache.isRevoked(10L, "fam-2", Instant.ofEpochSecond(1700000050))).isTrue();
        assertThat(cache.isRevoked(10L, "fam-2", Instant.ofEpochSecond(1700000200))).isFalse();

        when(redis.hasKey("auth:revoked:session:fam-err")).thenThrow(new RuntimeException("redis down"));
        assertThat(cache.isRevoked(10L, "fam-err", Instant.now())).isFalse();
    }

    @Test
    void userAgentParserHandlesEdgeAndEmpty() {
        var edge = UserAgentParser.parse("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0");
        assertThat(edge.browser()).isEqualTo("Microsoft Edge");
        assertThat(edge.os()).isEqualTo("Windows");
        assertThat(edge.deviceType()).isEqualTo("DESKTOP");

        var empty = UserAgentParser.parse("");
        assertThat(empty.deviceType()).isEqualTo("UNKNOWN");
    }
}
