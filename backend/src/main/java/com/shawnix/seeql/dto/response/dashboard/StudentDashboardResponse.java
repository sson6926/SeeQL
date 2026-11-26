package com.shawnix.seeql.dto.response.dashboard;

import java.util.List;

public final class StudentDashboardResponse {
    private StudentDashboardResponse() {}

    public record Streak(int currentStreak, int longestStreak, long totalSolved, List<WeekDay> weekDays) {}
    public record WeekDay(String label, boolean active) {}
    public record Activity(int year, List<List<ActivityDay>> heatmapWeeks) {}
    public record ActivityDay(String date, long count, int level, boolean inYear) {}
    public record Progress(long solved, long total, long percentage) {}
    public record DifficultyStats(Progress easy, Progress medium, Progress hard) {}
    public record TopicProgress(long id, String title, long solved, long total) {}
    public record Recommendation(long id, String title, String slug, String difficulty, String topic, long solves) {}
    public record UpcomingContest(long id, String title, String slug, String status, String statusLabel,
                                  String timeInfo, String duration, long participantsCount) {}
}
