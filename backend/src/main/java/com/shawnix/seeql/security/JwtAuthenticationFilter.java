package com.shawnix.seeql.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final CustomUserDetailsService userDetailsService;
    private final SessionRevocationService sessionRevocationService;

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        // Refresh/logout must work even if the client sends an expired access token.
        return java.util.Set.of("/api/auth/login", "/api/auth/register", "/api/auth/refresh",
                "/api/auth/logout").contains(request.getServletPath());
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        try {
            Claims claims = jwtService.parse(header.substring(7));
            UserDetails details = userDetailsService.loadUserByUsername(claims.getSubject());
            UserPrincipal principal = (UserPrincipal) details;
            Long tokenUserId = claims.get("userId", Long.class);
            Object tokenRoles = claims.get("roles");
            String sessionId = claims.get("sid", String.class);
            Instant issuedAt = claims.getIssuedAt() != null ? claims.getIssuedAt().toInstant() : null;

            if (sessionRevocationService != null && sessionRevocationService.isRevoked(principal.id(), sessionId, issuedAt)) {
                SecurityContextHolder.clearContext();
                filterChain.doFilter(request, response);
                return;
            }

            if (tokenUserId != null && principal.id() == tokenUserId.longValue() && principal.roles().equals(tokenRoles)
                    && SecurityContextHolder.getContext().getAuthentication() == null) {
                var authentication = new UsernamePasswordAuthenticationToken(
                        principal, null, principal.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        } catch (JwtException | IllegalArgumentException | UsernameNotFoundException ignored) {
            SecurityContextHolder.clearContext();
        } catch (org.springframework.dao.DataAccessException | org.springframework.transaction.TransactionException ex) {
            SecurityContextHolder.clearContext();
            response.setStatus(503);
            response.setContentType("application/json");
            response.getWriter().write("{\"code\":503,\"message\":\"Service temporarily unavailable; please try again later\",\"data\":null}");
            return;
        }
        filterChain.doFilter(request, response);
    }
}
