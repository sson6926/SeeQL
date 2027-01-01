package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.notification.AdminSendNotificationRequest;
import com.shawnix.seeql.dto.response.notification.AdminSendNotificationResponse;
import com.shawnix.seeql.service.AdminNotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/notifications")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminNotificationController {
    private final AdminNotificationService adminNotificationService;

    @PostMapping("/send")
    public ApiResponse<AdminSendNotificationResponse> send(@Valid @RequestBody AdminSendNotificationRequest request) {
        return ApiResponse.<AdminSendNotificationResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notifications dispatched successfully")
                .data(adminNotificationService.send(request))
                .build();
    }
}
