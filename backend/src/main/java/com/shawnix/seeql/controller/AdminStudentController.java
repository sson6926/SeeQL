package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.dashboard.AdminStudentOverview;
import com.shawnix.seeql.dto.response.dashboard.StudentDashboardResponse;
import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.service.SubmissionService;
import com.shawnix.seeql.service.StudentDashboardService;
import com.shawnix.seeql.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/admin/students")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminStudentController {
    private final UserService users;
    private final StudentDashboardService dashboards;
    private final SubmissionService submissions;

    @GetMapping("/{id}")
    public ApiResponse<UserResponse> profile(@PathVariable Long id) {
        return ok(requireStudent(id));
    }

    @GetMapping("/{id}/overview")
    public ApiResponse<AdminStudentOverview> overview(@PathVariable Long id) {
        requireStudent(id);
        return ok(dashboards.adminOverview(id));
    }

    @GetMapping("/{id}/activity")
    public ApiResponse<StudentDashboardResponse.Activity> activity(
            @PathVariable Long id,
            @RequestParam(required = false) Integer year
    ) {
        requireStudent(id);
        return ok(dashboards.activity(id, year));
    }

    @GetMapping("/{id}/submissions")
    public ApiResponse<PaginationResponse<SubmissionResponse>> history(
            @PathVariable Long id,
            @RequestParam(required = false) SubmissionSource source,
            @RequestParam(required = false) Verdict verdict,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @PageableDefault(size = 20) Pageable pageable
    ) {
        requireStudent(id);
        if (from != null && to != null && from.isAfter(to)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid submission date range");
        }

        Boolean contest = source == null ? null : source == SubmissionSource.CONTEST;
        return ok(submissions.studentHistory(id, contest, verdict,
                from == null ? null : from.atStartOfDay(),
                to == null ? null : to.plusDays(1).atStartOfDay(), pageable));
    }

    private UserResponse requireStudent(Long id) {
        UserResponse user = users.getUser(id);
        if (user.getRoles().stream().noneMatch("USER"::equalsIgnoreCase)) {
            throw new AppException(ErrorCode.USER_NOT_FOUND);
        }
        return user;
    }

    private <T> ApiResponse<T> ok(T data) {
        return ApiResponse.<T>builder().code(200).message("Success").data(data).build();
    }

    public enum SubmissionSource {
        PRACTICE, CONTEST
    }
}
