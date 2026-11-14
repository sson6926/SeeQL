package com.shawnix.seeql.dto.response.dashboard;

import java.util.List;

public final class TeacherDashboardResponse {
    private TeacherDashboardResponse() {}

    public record RecentProblem(long id, String title, String slug, String difficulty, String topic,
                                String status, String statusLabel, String updatedAt) {}

    public record SubmissionError(String key, String label, String sublabel, long count,
                                  long percentage, String tagColor) {}

    public record StrugglingProblem(long id, String title, String slug, String difficulty, String topic,
                                    long passRate, long totalSubmissions, long failedCount, String commonError) {}

    public record Difficulty(long solved, long total, long percentage) {}

    public record DifficultyStats(Difficulty easy, Difficulty medium, Difficulty hard) {}

    public record SubmissionTrend(String day, String date, String label, String period,
                                  long submissions, long accepted, long errorCount, long pendingCount) {}

    public record SubmissionTrends(List<SubmissionTrend> last7Days, List<SubmissionTrend> last4Weeks) {}

    public record Contest(long id, String title, String slug, String status, String statusLabel,
                          String timeInfo, String duration, long submittedCount,
                          long totalStudents, long participantsCount) {}
}
