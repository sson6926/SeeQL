package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.topic.CreateTopicRequest;
import com.shawnix.seeql.dto.request.topic.UpdateTopicRequest;
import com.shawnix.seeql.dto.request.topic.TopicProblemsRequest;
import com.shawnix.seeql.dto.response.topic.TopicResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.service.TopicService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.data.domain.Pageable;

import java.util.List;

@RestController
@RequestMapping("/api/topics")
@RequiredArgsConstructor
public class TopicController {

    private final TopicService topicService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<TopicResponse> createTopic(@Valid @RequestBody CreateTopicRequest request) {
        return ApiResponse.<TopicResponse>builder()
                .code(HttpStatus.CREATED.value())
                .message("Topic created successfully")
                .data(topicService.createTopic(request))
                .build();
    }

    @GetMapping
    public ApiResponse<List<TopicResponse>> getAllTopics() {
        return ApiResponse.<List<TopicResponse>>builder()
                .code(HttpStatus.OK.value())
                .message("Topics fetched successfully")
                .data(topicService.getAllTopics())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<TopicResponse> getTopicById(@PathVariable Long id) {
        return ApiResponse.<TopicResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Topic fetched successfully")
                .data(topicService.getTopicById(id))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<TopicResponse> updateTopic(@PathVariable Long id,
                                                   @Valid @RequestBody UpdateTopicRequest request) {
        return ApiResponse.<TopicResponse>builder()
                .code(HttpStatus.OK.value())
                .message("Topic updated successfully")
                .data(topicService.updateTopic(id, request))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteTopic(@PathVariable Long id) {
        topicService.deleteTopic(id);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Topic deleted successfully")
                .build();
    }

    @PostMapping("/{id}/problems")
    public ApiResponse<Void> addProblems(@PathVariable Long id,
                                         @Valid @RequestBody TopicProblemsRequest request) {
        topicService.addProblems(id, request.getProblemIds());
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Problems added to topic successfully")
                .build();
    }

    @DeleteMapping("/{topicId}/problems/{problemId}")
    public ApiResponse<Void> removeProblem(@PathVariable Long topicId, @PathVariable Long problemId) {
        topicService.removeProblem(topicId, problemId);
        return ApiResponse.<Void>builder()
                .code(HttpStatus.OK.value())
                .message("Problem removed from topic successfully")
                .build();
    }

    @GetMapping("/{id}/problems")
    public ApiResponse<PaginationResponse<ProblemSummaryResponse>> searchProblems(
            @PathVariable Long id,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) String keyword,
            Pageable pageable) {
        return ApiResponse.<PaginationResponse<ProblemSummaryResponse>>builder()
                .code(HttpStatus.OK.value()).message("Topic problems fetched successfully")
                .data(topicService.searchProblems(id, difficulty, keyword, pageable)).build();
    }
}
