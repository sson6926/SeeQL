package com.shawnix.seeql.dto.response.comment;

import java.time.LocalDateTime;

public record CommentResponse(
        Long id,
        Long problemId,
        Long userId,
        String userName,
        String content,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
