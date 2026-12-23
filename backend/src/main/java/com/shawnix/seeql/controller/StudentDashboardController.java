package com.shawnix.seeql.controller;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.response.dashboard.StudentDashboardResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.StudentDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard/student")
@RequiredArgsConstructor
@PreAuthorize("hasRole('USER')")
public class StudentDashboardController {
    private final StudentDashboardService service;

    @GetMapping("/streak")

    public ApiResponse<StudentDashboardResponse.Streak> streak(
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ok(service.streak(user.id()));
    }

    @GetMapping("/recommendations")

    public ApiResponse<List<StudentDashboardResponse.Recommendation>> recommendations(
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ok(service.recommendations(user.id()));
    }

    @GetMapping("/difficulty-progress")

    public ApiResponse<StudentDashboardResponse.DifficultyStats> difficultyProgress(
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ok(service.difficultyProgress(user.id()));
    }

    @GetMapping("/topic-progress")

    public ApiResponse<List<StudentDashboardResponse.TopicProgress>> topicProgress(
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ok(service.topicProgress(user.id()));
    }

    @GetMapping("/upcoming-contests")
    public ApiResponse<List<StudentDashboardResponse.UpcomingContest>> upcomingContests(
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ok(service.upcomingContests(user.id()));
    }

    @GetMapping("/activity")

    public ApiResponse<StudentDashboardResponse.Activity> activity(
            @AuthenticationPrincipal UserPrincipal user,
            @RequestParam(required = false) Integer year
    ) {
        int selectedYear = year == null ? LocalDate.now(ApplicationTime.ZONE).getYear() : year;
        if (selectedYear < 2000 || selectedYear > 2100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "year must be between 2000 and 2100");
        }
        return ok(service.activity(user.id(), selectedYear));
    }
    private <T> ApiResponse<T> ok(T data) {
        return ApiResponse.<T>builder()
                .code(HttpStatus.OK.value())
                .message("Student dashboard data fetched successfully")
                .data(data)
                .build();
    }
}
