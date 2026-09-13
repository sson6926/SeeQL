package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CreateUserResponse> create(@Valid @RequestBody CreateUserRequest request) {
        return response(201, "User created successfully", userService.createUser(request));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<PaginationResponse<UserResponse>> getAll(Pageable pageable) {
        return response(200, "Users fetched successfully", userService.getUsers(pageable));
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> getCurrentUser(
            @AuthenticationPrincipal UserPrincipal principal) {
        return response(
                200,
                "User fetched successfully",
                userService.getUser(principal.id())
        );
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    public ApiResponse<UserResponse> update(@PathVariable Long id, @Valid @RequestBody UpdateProfileRequest request) {
        return response(200, "User updated successfully", userService.updateProfile(id, request));
    }

    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<UserResponse> assignRole(@PathVariable Long id, @Valid @RequestBody AssignRoleRequest request) {
        return response(200, "User role assigned successfully", userService.assignRole(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<Void> delete(@PathVariable Long id, @AuthenticationPrincipal UserPrincipal actor) {
        userService.softDelete(id, actor.id());
        return response(200, "User deleted successfully", null);
    }

    private <T> ApiResponse<T> response(int code, String message, T data) {
        return ApiResponse.<T>builder()
                .code(code)
                .message(message)
                .data(data)
                .build();
    }
}
