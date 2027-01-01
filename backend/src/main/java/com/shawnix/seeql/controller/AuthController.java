package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.dto.response.auth.UserSessionResponse;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.security.ClientMetadata;
import com.shawnix.seeql.security.JwtService;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.security.RefreshTokenCookie;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.service.AuthService;
import com.shawnix.seeql.service.UserService;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final UserService userService;
    private final RefreshTokenCookie refreshCookie;
    private final JwtService jwtService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CreateUserResponse> register(@Valid @RequestBody CreateUserRequest request) {
        return response(201, "Registered successfully", userService.createUser(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request,
                                           HttpServletRequest servletRequest,
                                           HttpServletResponse servletResponse) {
        AuthService.AuthResult result = authService.login(request, ClientMetadata.fromRequest(servletRequest));
        refreshCookie.write(servletResponse, result.refreshToken(), result.expiresAt());
        return response(200, "Logged in successfully", result.response());
    }

    @PostMapping("/refresh")
    @Operation(description = "Uses the HttpOnly refresh cookie; no access token required.")
    public ApiResponse<AuthResponse> refresh(
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletRequest servletRequest,
            HttpServletResponse servletResponse) {
        try {
            AuthService.AuthResult result = authService.refresh(token, ClientMetadata.fromRequest(servletRequest));
            refreshCookie.write(servletResponse, result.refreshToken(), result.expiresAt());
            return response(200, "Token refreshed successfully", result.response());
        } catch (AppException ex) {
            if (ex.getErrorCode() == ErrorCode.INVALID_REFRESH_TOKEN) refreshCookie.clear(servletResponse);
            throw ex;
        }
    }

    @GetMapping("/sessions")
    @Operation(description = "Lists active login sessions for the authenticated user.")
    public ApiResponse<List<UserSessionResponse>> listSessions(
            @AuthenticationPrincipal UserPrincipal principal,
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletRequest servletRequest) {
        return response(200, "Sessions fetched successfully",
                authService.listSessions(principal.id(), token, extractSessionId(servletRequest)));
    }

    @DeleteMapping("/sessions/{familyId}")
    @Operation(description = "Revokes a single login session belonging to the authenticated user.")
    public ApiResponse<Void> revokeSession(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String familyId,
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletRequest servletRequest,
            HttpServletResponse servletResponse) {
        boolean revokedCurrent = authService.revokeSession(
                principal.id(), familyId, token, extractSessionId(servletRequest));
        if (revokedCurrent) {
            refreshCookie.clear(servletResponse);
        }
        return response(200, "Session revoked successfully", null);
    }

    @PostMapping("/logout-others")
    @Operation(description = "Revokes all login sessions except the current one.")
    public ApiResponse<Map<String, Integer>> logoutOthers(
            @AuthenticationPrincipal UserPrincipal principal,
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletRequest servletRequest) {
        int revokedCount = authService.logoutOthers(principal.id(), token, extractSessionId(servletRequest));
        return response(200, "Other sessions logged out successfully", Map.of("revokedCount", revokedCount));
    }

    @PostMapping("/logout")
    @Operation(description = "Revokes the session identified by the refresh cookie.")
    public ApiResponse<Void> logout(
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletResponse servletResponse) {
        authService.logout(token);
        refreshCookie.clear(servletResponse);
        return response(200, "Logged out successfully", null);
    }

    @PostMapping("/logout-all")
    public ApiResponse<Void> logoutAll(@AuthenticationPrincipal UserPrincipal principal,
                                       HttpServletResponse servletResponse) {
        authService.logoutAll(principal.id());
        refreshCookie.clear(servletResponse);
        return response(200, "All sessions logged out successfully", null);
    }

    @PutMapping("/me/password")
    public ApiResponse<AuthResponse> changePassword(@AuthenticationPrincipal UserPrincipal principal,
                                                    @Valid @RequestBody ChangePasswordRequest request,
                                                    HttpServletRequest servletRequest,
                                                    HttpServletResponse servletResponse) {
        AuthService.AuthResult result = authService.changePasswordAndRotateSession(
                principal.id(), request, ClientMetadata.fromRequest(servletRequest));
        refreshCookie.write(servletResponse, result.refreshToken(), result.expiresAt());
        return response(200, "Password changed successfully", result.response());
    }

    private String extractSessionId(HttpServletRequest request) {
        if (request == null) return null;
        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) return null;
        try {
            return jwtService.parse(header.substring(7)).get("sid", String.class);
        } catch (JwtException | IllegalArgumentException ex) {
            return null;
        }
    }

    private <T> ApiResponse<T> response(int code, String message, T data) {
        return ApiResponse.<T>builder()
                .code(code)
                .message(message)
                .data(data)
                .build();
    }
}
