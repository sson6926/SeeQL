package com.shawnix.seeql.dto.response.dashboard;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;

import java.time.LocalDate;
import java.util.List;

public record AdminStudentOverview(
        long solvedCount,
        long submissionCount,
        int currentStreak,
        StudentDashboardResponse.DifficultyStats difficultyStats,
        List<DailySubmissions> dailySubmissions,
        List<SubmissionResponse> recentSubmissions
) {
    public record DailySubmissions(LocalDate day, long total) {}
}
