package com.shawnix.seeql.security;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;
import java.time.*;

@Component
public class RefreshTokenCookie {
    public static final String NAME = "seeql_refresh";
    private final boolean secure;
    private final Clock clock;

    public RefreshTokenCookie(@Value("${app.auth.cookie-secure:true}") boolean secure, Clock clock) {
        this.secure = secure;
        this.clock = clock;
    }

    public void write(HttpServletResponse response, String token, Instant expiresAt) {
        set(response, token, Math.max(0, Duration.between(clock.instant(), expiresAt).getSeconds()));
    }

    public void clear(HttpServletResponse response) { set(response, "", 0); }

    private void set(HttpServletResponse response, String value, long maxAge) {
        String sameSite = secure ? "None" : "Lax";
        response.addHeader(HttpHeaders.SET_COOKIE, ResponseCookie.from(NAME, value)
                .httpOnly(true).secure(secure).sameSite(sameSite).path("/api/auth")
                .maxAge(maxAge).build().toString());
        response.setHeader(HttpHeaders.CACHE_CONTROL, "no-store");
    }
}
