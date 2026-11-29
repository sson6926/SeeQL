package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.response.dashboard.TeacherDashboardResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.TeacherDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard/teacher")
@RequiredArgsConstructor
@PreAuthorize("hasRole('TEACHER')")
public class TeacherDashboardController {
    private final TeacherDashboardService service;

    @GetMapping("/recent-problems")
    public ApiResponse<List<TeacherDashboardResponse.RecentProblem>> recentProblems(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.recentProblems(user.id()));
    }

    @GetMapping("/contests")
    public ApiResponse<List<TeacherDashboardResponse.Contest>> contests(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.contests(user.id()));
    }

    @GetMapping("/difficulty-stats")
    public ApiResponse<TeacherDashboardResponse.DifficultyStats> difficultyStats(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.difficultyStats(user.id()));
    }

    @GetMapping("/submission-errors")
    public ApiResponse<List<TeacherDashboardResponse.SubmissionError>> submissionErrors(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.submissionErrors(user.id()));
    }

    @GetMapping("/struggling-problems")
    public ApiResponse<List<TeacherDashboardResponse.StrugglingProblem>> strugglingProblems(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.strugglingProblems(user.id()));
    }

    @GetMapping("/submission-trends")
    public ApiResponse<TeacherDashboardResponse.SubmissionTrends> submissionTrends(@AuthenticationPrincipal UserPrincipal user) {
        return ok(service.submissionTrends(user.id()));
    }

    private <T> ApiResponse<T> ok(T data) {
        return ApiResponse.<T>builder()
                .code(200)
                .message("Teacher dashboard data fetched successfully")
                .data(data)
                .build();
    }
}
