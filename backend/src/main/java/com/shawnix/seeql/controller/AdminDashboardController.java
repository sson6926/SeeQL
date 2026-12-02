package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.response.dashboard.AdminDashboardResponse;
import com.shawnix.seeql.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {
    private final AdminDashboardService service;

    @GetMapping("/user-stats")
    public ApiResponse<AdminDashboardResponse.UserStats> userStats() {
        return ok(service.userStats());
    }

    @GetMapping("/role-distribution")
    public ApiResponse<List<AdminDashboardResponse.RoleDistribution>> roleDistribution() {
        return ok(service.roleDistribution());
    }

    @GetMapping("/difficulty-stats")
    public ApiResponse<AdminDashboardResponse.DifficultyStats> difficultyStats() {
        return ok(service.difficultyStats());
    }

    @GetMapping("/contests")
    public ApiResponse<List<AdminDashboardResponse.Contest>> contests() {
        return ok(service.contests());
    }

    @GetMapping("/submission-trends")
    public ApiResponse<AdminDashboardResponse.SubmissionTrends> submissionTrends() {
        return ok(service.submissionTrends());
    }

    @GetMapping("/peak-hours")
    public ApiResponse<List<AdminDashboardResponse.PeakHour>> peakHours() {
        return ok(service.peakHours());
    }

    private <T> ApiResponse<T> ok(T data) {
        return ApiResponse.<T>builder()
                .code(HttpStatus.OK.value())
                .message("Admin dashboard data fetched successfully")
                .data(data)
                .build();
    }
}
