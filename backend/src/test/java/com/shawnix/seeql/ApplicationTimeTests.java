package com.shawnix.seeql;

import com.shawnix.seeql.entity.RefreshToken;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.security.CustomUserDetailsService;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.RefreshTokenService;
import com.shawnix.seeql.util.ApplicationTime;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import java.time.*;
import java.util.List;
import java.util.Optional;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class ApplicationTimeTests {
    @Test
    void vietnamCalendarDayCrossesMidnightBeforeUtc() {
        Instant instant = Instant.parse("2026-12-19T18:00:00Z");
        assertThat(LocalDateTime.ofInstant(instant, ApplicationTime.ZONE))
                .isEqualTo(LocalDateTime.of(2026, 12, 20, 1, 0));
    }

    @Test
    void submissionUsesHcmEvenWhenHostIsUtc() throws Exception {
        var method = Submission.class.getDeclaredMethod("onCreate");
        method.setAccessible(true);
        var submission = new Submission();
        LocalDateTime before = LocalDateTime.now(ApplicationTime.ZONE);
        method.invoke(submission);
        assertThat(submission.getSubmittedAt()).isBetween(before, LocalDateTime.now(ApplicationTime.ZONE));
    }

    @Test
    void refreshRotationStoresHcmWithoutExtendingAbsoluteExpiry() {
        var tokens = mock(RefreshTokenRepository.class);
        var users = mock(UserRepository.class);
        var details = mock(CustomUserDetailsService.class);
        Instant instant = Instant.parse("2026-12-19T18:00:00Z");
        Clock clock = Clock.fixed(instant, ZoneOffset.UTC);
        var principal = new UserPrincipal(7L, "user@test.com", "hash", List.of("USER"));
        when(users.findActiveForUpdate(7L)).thenReturn(Optional.of(
                User.builder().id(7L).email("user@test.com").password("hash").build()));
        when(details.loadUserByUsername("user@test.com")).thenReturn(principal);
        var service = new RefreshTokenService(tokens, users, details, clock, Duration.ofDays(30));
        var grant = service.issue(principal);
        var captor = ArgumentCaptor.forClass(RefreshToken.class);
        verify(tokens).save(captor.capture());
        RefreshToken original = captor.getValue();
        assertThat(original.getCreatedAt()).isEqualTo(LocalDateTime.of(2026, 12, 20, 1, 0));
        assertThat(grant.expiresAt()).isEqualTo(instant.plus(Duration.ofDays(30)));
        when(tokens.findOwner(anyString())).thenReturn(Optional.of(7L));
        when(tokens.findLockedByHash(anyString())).thenReturn(Optional.of(original));
        var rotated = service.rotate(grant.refreshToken()).orElseThrow();
        assertThat(rotated.expiresAt()).isEqualTo(grant.expiresAt());
        assertThat(original.getUsedAt()).isEqualTo(original.getCreatedAt());
    }
}
