package com.shawnix.seeql.dto.response.comment;

import java.time.LocalDateTime;
import java.util.List;

public record CommentResponse(
        Long id,
        Long problemId,
        Long parentId,
        Long userId,
        String userName,
        String userAvatarUrl,
        String content,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<CommentResponse> replies
) {
}
