package com.shawnix.seeql.dto.response.dashboard;

import java.util.List;

public final class AdminDashboardResponse {
    private AdminDashboardResponse() {}

    public record UserStats(long totalUsers, long newThisWeek, long activeLearners, long contestParticipants) {}
    public record RoleDistribution(String role, String roleKey, long count, long percentage) {}
    public record Difficulty(long solved, long total, long percentage) {}
    public record DifficultyStats(Difficulty easy, Difficulty medium, Difficulty hard) {}
    public record SubmissionTrend(String day, String date, String label, String period,
                                  long submissions, long accepted, long errorCount, long pendingCount) {}
    public record SubmissionTrends(List<SubmissionTrend> last7Days, List<SubmissionTrend> last4Weeks) {}
    public record PeakHour(String hour, long submissions, long percentage) {}
    public record Contest(long id, String title, String slug, String status, String statusLabel,
                          String timeInfo, String duration, long submittedCount,
                          long totalStudents, long participantsCount) {}
}
