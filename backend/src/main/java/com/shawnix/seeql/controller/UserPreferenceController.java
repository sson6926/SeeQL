package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.user.UpdateUserPreferenceRequest;
import com.shawnix.seeql.dto.response.user.UserPreferenceResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.UserPreferenceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users/me/preferences")
@RequiredArgsConstructor
public class UserPreferenceController {
    private final UserPreferenceService userPreferenceService;

    @GetMapping
    public ApiResponse<UserPreferenceResponse> getMyPreferences(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.<UserPreferenceResponse>builder()
                .code(200)
                .message("User preferences fetched successfully")
                .data(userPreferenceService.getPreferences(principal.id()))
                .build();
    }

    @PatchMapping
    public ApiResponse<UserPreferenceResponse> updateMyPreferences(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateUserPreferenceRequest request) {
        return ApiResponse.<UserPreferenceResponse>builder()
                .code(200)
                .message("User preferences updated successfully")
                .data(userPreferenceService.updatePreferences(principal.id(), request))
                .build();
    }
}
