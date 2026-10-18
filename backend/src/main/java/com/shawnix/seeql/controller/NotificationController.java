package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService service;

    @GetMapping
    public ApiResponse<PaginationResponse<NotificationResponse>> getMine(
            @AuthenticationPrincipal UserPrincipal user,
            @PageableDefault(size = 20, sort = "createdAt", direction = org.springframework.data.domain.Sort.Direction.DESC) Pageable pageable) {
        return ApiResponse.<PaginationResponse<NotificationResponse>>builder()
                .code(HttpStatus.OK.value()).message("Notifications fetched successfully")
                .data(service.getMine(user.id(), pageable)).build();
    }

    @PatchMapping("/{id}/read")
    public ApiResponse<NotificationResponse> markRead(@AuthenticationPrincipal UserPrincipal user, @PathVariable Long id) {
        return ApiResponse.<NotificationResponse>builder().code(HttpStatus.OK.value())
                .message("Notification marked as read").data(service.markRead(user.id(), id)).build();
    }
}
