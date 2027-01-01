package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.comment.CommentRequest;
import com.shawnix.seeql.dto.response.comment.CommentResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService service;

    @PostMapping("/problems/{problemId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CommentResponse> create(
            @PathVariable Long problemId,
            @Valid @RequestBody CommentRequest request,
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ApiResponse.<CommentResponse>builder()
                .code(HttpStatus.CREATED.value())
                .data(service.create(problemId, user.id(), request))
                .build();
    }

    @GetMapping("/problems/{problemId}")
    public ApiResponse<PaginationResponse<CommentResponse>> list(
            @PathVariable Long problemId,
            @RequestParam(defaultValue = "false") boolean threaded,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return ApiResponse.<PaginationResponse<CommentResponse>>builder()
                .code(HttpStatus.OK.value())
                .data(threaded ? service.threads(problemId, page, size) : service.list(problemId, page, size))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<CommentResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody CommentRequest request,
            @AuthenticationPrincipal UserPrincipal user
    ) {
        return ApiResponse.<CommentResponse>builder()
                .code(HttpStatus.OK.value())
                .data(service.update(id, user.id(), request))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal user
    ) {
        service.delete(id, user.id());
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .build();
    }
}
