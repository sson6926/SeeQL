package com.shawnix.seeql.enums;

import lombok.Getter;

import java.util.Arrays;
import java.util.List;

@Getter
public enum NotificationType {
    // Contest
    CONTEST_REGISTERED(NotificationCategory.CONTEST, "Đăng ký kỳ thi thành công"),
    CONTEST_STARTING_SOON(NotificationCategory.CONTEST, "Kỳ thi sắp bắt đầu"),
    CONTEST_STARTED(NotificationCategory.CONTEST, "Kỳ thi đã bắt đầu"),
    CONTEST_ENDED(NotificationCategory.CONTEST, "Kỳ thi đã kết thúc"),
    CONTEST_CANCELLED(NotificationCategory.CONTEST, "Kỳ thi đã bị hủy"),
    CONTEST_RESCHEDULED(NotificationCategory.CONTEST, "Kỳ thi thay đổi lịch"),
    CONTEST_RESULT_PUBLISHED(NotificationCategory.CONTEST, "Đã công bố kết quả kỳ thi"),

    // Problem
    PROBLEM_PUBLISHED(NotificationCategory.PROBLEM, "Bài tập mới được xuất bản"),
    PROBLEM_PUBLISH_SUCCEEDED(NotificationCategory.PROBLEM, "Xuất bản bài tập thành công"),
    PROBLEM_PUBLISH_FAILED(NotificationCategory.PROBLEM, "Xuất bản bài tập thất bại"),
    PROBLEM_UPDATED(NotificationCategory.PROBLEM, "Bài tập đã được cập nhật"),

    // Submission
    SUBMISSION_GRADED(NotificationCategory.SUBMISSION, "Bài nộp đã được chấm"),
    SUBMISSION_REJUDGED(NotificationCategory.SUBMISSION, "Bài nộp đã được chấm lại"),

    // Playground
    PLAYGROUND_SESSION_EXPIRING(NotificationCategory.PLAYGROUND, "Phiên Playground sắp hết hạn"),
    PLAYGROUND_SESSION_TERMINATED(NotificationCategory.PLAYGROUND, "Phiên Playground đã bị dừng"),
    PLAYGROUND_QUOTA_WARNING(NotificationCategory.PLAYGROUND, "Sắp hết hạn mức Playground"),
    PLAYGROUND_QUOTA_EXCEEDED(NotificationCategory.PLAYGROUND, "Đã hết hạn mức Playground"),
    PLAYGROUND_QUOTA_GRANTED(NotificationCategory.PLAYGROUND, "Được cấp thêm hạn mức Playground"),

    // Account
    ACCOUNT_NEW_LOGIN(NotificationCategory.ACCOUNT, "Đăng nhập mới vào tài khoản"),
    ACCOUNT_PASSWORD_CHANGED(NotificationCategory.ACCOUNT, "Mật khẩu tài khoản đã thay đổi"),
    ACCOUNT_ROLE_CHANGED(NotificationCategory.ACCOUNT, "Quyền tài khoản đã thay đổi"),

    // System
    SYSTEM_ANNOUNCEMENT(NotificationCategory.SYSTEM, "Thông báo từ hệ thống"),
    SYSTEM_MAINTENANCE(NotificationCategory.SYSTEM, "Thông báo bảo trì hệ thống");

    private final NotificationCategory category;
    private final String defaultTitle;

    NotificationType(NotificationCategory category, String defaultTitle) {
        this.category = category;
        this.defaultTitle = defaultTitle;
    }

    public static List<NotificationType> byCategory(NotificationCategory category) {
        if (category == null) {
            return List.of();
        }
        return Arrays.stream(values())
                .filter(type -> type.category == category)
                .toList();
    }
}
