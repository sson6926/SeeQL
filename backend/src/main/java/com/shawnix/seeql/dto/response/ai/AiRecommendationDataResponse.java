package com.shawnix.seeql.dto.response.ai;

import java.util.List;

public final class AiRecommendationDataResponse {
    private AiRecommendationDataResponse() {
    }

    public record Problem(Long id, String slug, String title, String difficulty, List<String> topics,
                          String createdAt) {
    }

    public record Submission(Long id, Long userId, Long problemId, String kind, String verdict,
                             String errorType, Integer passedCount, Integer totalCount, String submittedAt) {
    }

    public record Problems(List<Problem> items) {
    }

    public record Submissions(List<Submission> items, Long nextAfterId) {
    }
}