package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.AuthService;
import com.shawnix.seeql.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final UserService userService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CreateUserResponse> register(@Valid @RequestBody CreateUserRequest request) {
        return response(201, "Registered successfully", userService.createUser(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return response(200, "Logged in successfully", authService.login(request));
    }

    @PutMapping("/me/password")
    public ApiResponse<Void> changePassword(@AuthenticationPrincipal UserPrincipal principal,
                                             @Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(principal.id(), request);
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
