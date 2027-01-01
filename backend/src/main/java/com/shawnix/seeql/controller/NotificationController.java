package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.notification.BulkNotificationIdsRequest;
import com.shawnix.seeql.dto.request.notification.NotificationFilter;
import com.shawnix.seeql.dto.response.notification.NotificationBulkActionResponse;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.dto.response.notification.UnreadCountResponse;
import com.shawnix.seeql.enums.NotificationCategory;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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
            @RequestParam(required = false) NotificationCategory category,
            @RequestParam(required = false) Boolean read,
            @RequestParam(required = false) String keyword,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        NotificationFilter filter = new NotificationFilter(category, read, keyword);
        return ApiResponse.<PaginationResponse<NotificationResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Notifications fetched successfully")
                .data(service.getNotifications(user.id(), filter, pageable))
                .build();
    }

    @GetMapping("/unread-count")
    public ApiResponse<UnreadCountResponse> getUnreadCount(@AuthenticationPrincipal UserPrincipal user) {
        return ApiResponse.<UnreadCountResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Unread notification count fetched successfully")
                .data(new UnreadCountResponse(service.getUnreadCount(user.id())))
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<NotificationResponse> getById(
            @AuthenticationPrincipal UserPrincipal user,
            @PathVariable Long id
    ) {
        return ApiResponse.<NotificationResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notification fetched successfully")
                .data(service.getNotification(user.id(), id))
                .build();
    }

    @PatchMapping("/{id}/read")
    public ApiResponse<NotificationResponse> markRead(
            @AuthenticationPrincipal UserPrincipal user,
            @PathVariable Long id
    ) {
        return ApiResponse.<NotificationResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notification marked as read")
                .data(service.markAsRead(user.id(), id))
                .build();
    }

    @PatchMapping("/{id}/unread")
    public ApiResponse<NotificationResponse> markUnread(
            @AuthenticationPrincipal UserPrincipal user,
            @PathVariable Long id
    ) {
        return ApiResponse.<NotificationResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notification marked as unread")
                .data(service.markAsUnread(user.id(), id))
                .build();
    }

    @PostMapping("/read-all")
    public ApiResponse<NotificationBulkActionResponse> markAllRead(@AuthenticationPrincipal UserPrincipal user) {
        int updated = service.markAllAsRead(user.id());
        return ApiResponse.<NotificationBulkActionResponse>builder()
                .code(HttpStatus.OK.value())
                .message("All notifications marked as read")
                .data(new NotificationBulkActionResponse(updated))
                .build();
    }

    @PostMapping("/bulk-read")
    public ApiResponse<NotificationBulkActionResponse> bulkRead(
            @AuthenticationPrincipal UserPrincipal user,
            @Valid @RequestBody BulkNotificationIdsRequest request
    ) {
        int updated = service.markManyAsRead(user.id(), request.ids());
        return ApiResponse.<NotificationBulkActionResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notifications marked as read")
                .data(new NotificationBulkActionResponse(updated))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(
            @AuthenticationPrincipal UserPrincipal user,
            @PathVariable Long id
    ) {
        service.delete(user.id(), id);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Notification deleted successfully")
                .build();
    }

    @PostMapping("/bulk-delete")
    public ApiResponse<NotificationBulkActionResponse> bulkDelete(
            @AuthenticationPrincipal UserPrincipal user,
            @Valid @RequestBody BulkNotificationIdsRequest request
    ) {
        int deleted = service.deleteMany(user.id(), request.ids());
        return ApiResponse.<NotificationBulkActionResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Notifications deleted successfully")
                .data(new NotificationBulkActionResponse(deleted))
                .build();
    }
}
