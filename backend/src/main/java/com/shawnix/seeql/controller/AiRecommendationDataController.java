package com.shawnix.seeql.controller;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.dto.response.ai.AiRecommendationDataResponse;
import com.shawnix.seeql.repository.AiRecommendationDataRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/internal/ai/recommendation")
public class AiRecommendationDataController {
    private static final int MAX_LIMIT = 5000;

    private final AiRecommendationDataRepository repository;
    private final String serviceKey;

    public AiRecommendationDataController(AiRecommendationDataRepository repository,
                                          @Value("${app.ai-service.api-key:}") String serviceKey) {
        this.repository = repository;
        this.serviceKey = serviceKey;
    }

    @GetMapping("/problems")
    public ResponseEntity<AiRecommendationDataResponse.Problems> problems(
            @RequestHeader(value = "X-AI-Service-Key", required = false) String key) {
        if (!authorized(key)) return ResponseEntity.status(401).build();
        List<AiRecommendationDataResponse.Problem> items = repository.publicProblems().stream()
                .map(row -> new AiRecommendationDataResponse.Problem(row.getId(), row.getSlug(), row.getTitle(),
                        row.getDifficulty(), topics(row.getTopics()), utc(row.getCreatedAt())))
                .toList();
        return ResponseEntity.ok(new AiRecommendationDataResponse.Problems(items));
    }

    @GetMapping("/submissions")
    public ResponseEntity<AiRecommendationDataResponse.Submissions> submissions(
            @RequestHeader(value = "X-AI-Service-Key", required = false) String key,
            @RequestParam(required = false) Long userId,
            @RequestParam(defaultValue = "0") long afterId,
            @RequestParam(defaultValue = "1000") int limit) {
        if (!authorized(key)) return ResponseEntity.status(401).build();
        int size = Math.max(1, Math.min(limit, MAX_LIMIT));
        List<AiRecommendationDataRepository.SubmissionRow> rows = userId == null
                ? repository.practiceSubmissions(afterId, size)
                : repository.practiceSubmissionsOfUser(userId, afterId, size);
        List<AiRecommendationDataResponse.Submission> items = rows.stream()
                .map(row -> new AiRecommendationDataResponse.Submission(row.getId(), row.getUserId(),
                        row.getProblemId(), row.getKind(), row.getVerdict(), row.getErrorType(),
                        row.getPassedCount(), row.getTotalCount(), utc(row.getSubmittedAt())))
                .toList();
        Long next = rows.size() == size ? rows.get(rows.size() - 1).getId() : null;
        return ResponseEntity.ok(new AiRecommendationDataResponse.Submissions(items, next));
    }

    private boolean authorized(String key) {
        return !serviceKey.isBlank() && key != null && MessageDigest.isEqual(
                serviceKey.getBytes(StandardCharsets.UTF_8), key.getBytes(StandardCharsets.UTF_8));
    }

    private static List<String> topics(String joined) {
        if (joined == null || joined.isBlank()) return List.of();
        return Arrays.stream(joined.split("\\|\\|")).filter(s -> !s.isBlank()).toList();
    }

    private static String utc(LocalDateTime time) {
        return time == null ? null : time.atZone(ApplicationTime.ZONE).withZoneSameInstant(ZoneOffset.UTC).toOffsetDateTime().toString();
    }
}