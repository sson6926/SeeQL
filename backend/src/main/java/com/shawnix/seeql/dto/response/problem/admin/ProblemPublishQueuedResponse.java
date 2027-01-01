package com.shawnix.seeql.dto.response.problem.admin;

public record ProblemPublishQueuedResponse(
        Long problemId,
        String slug,
        boolean queued,
        boolean alreadyInProgress
) {}
