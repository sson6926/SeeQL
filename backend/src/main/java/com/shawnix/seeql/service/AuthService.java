package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.request.user.ChangePasswordRequest;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.dto.response.auth.UserSessionResponse;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.security.ClientMetadata;
import com.shawnix.seeql.security.JwtService;
import com.shawnix.seeql.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokens;
    private final UserService userService;

    public AuthResult login(LoginRequest request) {
        return login(request, ClientMetadata.empty());
    }

    public AuthResult login(LoginRequest request, ClientMetadata metadata) {
        try {
            var authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                    request.getEmail().trim().toLowerCase(Locale.ROOT), request.getPassword()));
            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
            return result(refreshTokens.issue(principal, metadata));
        } catch (BadCredentialsException ex) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
    }

    public AuthResult refresh(String rawToken) {
        return refresh(rawToken, ClientMetadata.empty());
    }

    public AuthResult refresh(String rawToken, ClientMetadata metadata) {
        // rotate commits before we convert rejection to an HTTP error.
        return result(refreshTokens.rotate(rawToken, metadata)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_REFRESH_TOKEN)));
    }

    public List<UserSessionResponse> listSessions(Long userId, String rawRefreshToken, String fallbackSessionId) {
        String currentFamilyId = resolveCurrentSessionId(userId, rawRefreshToken, fallbackSessionId);
        return refreshTokens.listActiveSessions(userId, currentFamilyId);
    }

    public boolean revokeSession(Long userId, String familyId, String rawRefreshToken, String fallbackSessionId) {
        String currentFamilyId = resolveCurrentSessionId(userId, rawRefreshToken, fallbackSessionId);
        refreshTokens.revokeSession(userId, familyId);
        return currentFamilyId != null && currentFamilyId.equals(familyId);
    }

    public int logoutOthers(Long userId, String rawRefreshToken, String fallbackSessionId) {
        String currentFamilyId = resolveCurrentSessionId(userId, rawRefreshToken, fallbackSessionId);
        return refreshTokens.revokeOtherSessions(userId, currentFamilyId);
    }

    @Transactional
    public AuthResult changePasswordAndRotateSession(Long userId, ChangePasswordRequest request, ClientMetadata metadata) {
        List<String> previousFamilies = refreshTokens.findActiveFamilyIds(userId);
        userService.changePassword(userId, request);
        refreshTokens.revokeFamiliesInCache(previousFamilies);
        return result(refreshTokens.issueForUserId(userId, metadata));
    }

    public void logout(String rawToken) { refreshTokens.logout(rawToken); }

    public void logoutAll(Long userId) { refreshTokens.logoutAll(userId); }

    private String resolveCurrentSessionId(Long userId, String rawRefreshToken, String fallbackSessionId) {
        return refreshTokens.resolveCurrentFamilyId(userId, rawRefreshToken)
                .orElse(fallbackSessionId);
    }

    private AuthResult result(RefreshTokenService.Grant grant) {
        UserPrincipal principal = grant.principal();
        AuthResponse response = AuthResponse.builder()
                .accessToken(jwtService.generateToken(principal, grant.familyId()))
                .expiresIn(jwtService.getExpirationMs() / 1000)
                .build();
        return new AuthResult(response, grant.refreshToken(), grant.expiresAt());
    }

    public record AuthResult(AuthResponse response, String refreshToken, Instant expiresAt) {
        @Override public String toString() { return "AuthResult[redacted]"; }
    }
}
