package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.security.RefreshTokenCookie;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.service.AuthService;
import com.shawnix.seeql.service.UserService;
import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final UserService userService;
    private final RefreshTokenCookie refreshCookie;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CreateUserResponse> register(@Valid @RequestBody CreateUserRequest request) {
        return response(201, "Registered successfully", userService.createUser(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request,
                                           HttpServletResponse servletResponse) {
        AuthService.AuthResult result = authService.login(request);
        refreshCookie.write(servletResponse, result.refreshToken(), result.expiresAt());
        return response(200, "Logged in successfully", result.response());
    }

    @PostMapping("/refresh")
    @Operation(description = "Uses the HttpOnly refresh cookie; no access token required.")
    public ApiResponse<AuthResponse> refresh(
            @Parameter(hidden = true) @CookieValue(name = RefreshTokenCookie.NAME, required = false) String token,
            HttpServletResponse servletResponse) {
        try {
            AuthService.AuthResult result = authService.refresh(token);
            refreshCookie.write(servletResponse, result.refreshToken(), result.expiresAt());
            return response(200, "Token refreshed successfully", result.response());
        } catch (AppException ex) {
            if (ex.getErrorCode() == ErrorCode.INVALID_REFRESH_TOKEN) refreshCookie.clear(servletResponse);
            throw ex;
        }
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

    @GetMapping("/me")
    public ApiResponse<UserResponse> me(@AuthenticationPrincipal UserPrincipal principal) {
        return response(200, "Current user", userService.getUser(principal.id()));
    }

    @PutMapping("/me/password")
    public ApiResponse<Void> changePassword(@AuthenticationPrincipal UserPrincipal principal,
                                             @Valid @RequestBody ChangePasswordRequest request,
                                             HttpServletResponse servletResponse) {
        userService.changePassword(principal.id(), request);
        refreshCookie.clear(servletResponse);
        return response(200, "Password changed successfully", null);
    }

    private <T> ApiResponse<T> response(int code, String message, T data) {
        return ApiResponse.<T>builder()
                .code(code)
                .message(message)
                .data(data)
                .build();
    }
}
