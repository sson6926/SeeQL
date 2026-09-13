package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.security.JwtService;
import com.shawnix.seeql.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import java.time.Instant;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokens;

    public AuthResult login(LoginRequest request) {
        try {
            var authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                    request.getEmail().trim().toLowerCase(Locale.ROOT), request.getPassword()));
            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
            return result(refreshTokens.issue(principal));
        } catch (BadCredentialsException ex) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
    }

    public AuthResult refresh(String rawToken) {
        // rotate commits before we convert rejection to an HTTP error.
        return result(refreshTokens.rotate(rawToken)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_REFRESH_TOKEN)));
    }

    public void logout(String rawToken) { refreshTokens.logout(rawToken); }

    public void logoutAll(Long userId) { refreshTokens.logoutAll(userId); }

    private AuthResult result(RefreshTokenService.Grant grant) {
        UserPrincipal principal = grant.principal();
        AuthResponse response = AuthResponse.builder()
                .accessToken(jwtService.generateToken(principal))
                .expiresIn(jwtService.getExpirationMs() / 1000)
                .userId(principal.id()).roles(principal.roles()).build();
        return new AuthResult(response, grant.refreshToken(), grant.expiresAt());
    }

    public record AuthResult(AuthResponse response, String refreshToken, Instant expiresAt) {
        @Override public String toString() { return "AuthResult[redacted]"; }
    }
}
