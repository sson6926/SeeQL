package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.comment.CommentRequest;
import com.shawnix.seeql.dto.response.comment.CommentResponse;
import com.shawnix.seeql.entity.Comment;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.CommentRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.util.MediaUrl;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.domain.Pageable;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository comments;
    private final ProblemRepository problems;
    private final UserRepository users;

    @Transactional
    public CommentResponse create(Long problemId, Long userId, CommentRequest request) {
        var problem = problems.findById(problemId)
                .filter(p -> p.getDeletedAt() == null)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        var user = users.findById(userId)
                .filter(u -> u.getDeletedAt() == null)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        if (request.parentId() != null) {
            var parent = comments.findById(request.parentId())
                    .orElseThrow(() -> new AppException(ErrorCode.COMMENT_NOT_FOUND));
            if (parent.getParentId() != null || !parent.getProblem().getId().equals(problemId)) {
                throw new AppException(ErrorCode.INVALID_COMMENT_PARENT);
            }
        }
        var comment = new Comment();
        comment.setParentId(request.parentId());
        comment.setProblem(problem);
        comment.setUser(user);
        comment.setContent(request.content().trim());
        return map(comments.save(comment));
    }

    @Transactional(readOnly = true)
    public PaginationResponse<CommentResponse> list(Long problemId, int page, int size) {
        var pageable = commentPage(problemId, page, size);
        return PaginationResponse.from(comments.findByProblemId(problemId, pageable), this::map);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<CommentResponse> threads(Long problemId, int page, int size) {
        var roots = comments.findRoots(problemId, commentPage(problemId, page, size));
        var ids = roots.stream().map(Comment::getId).toList();
        if (ids.isEmpty()) {
            return PaginationResponse.from(roots, this::map);
        }
        var replies = comments.findReplies(problemId, ids).stream()
                .collect(Collectors.groupingBy(Comment::getParentId, Collectors.mapping(this::map, Collectors.toList())));
        return PaginationResponse.from(roots, root -> map(root, replies.getOrDefault(root.getId(), List.of())));
    }

    private Pageable commentPage(Long problemId, int page, int size) {
        if (page < 0 || size < 1 || size > 100) {
            throw new AppException(ErrorCode.INVALID_COMMENT_PAGE);
        }
        if (!problems.existsById(problemId)) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }

        return PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt", "id"));
    }

    @Transactional
    public CommentResponse update(Long id, Long userId, CommentRequest request) {
        var comment = owned(id, userId);
        comment.setContent(request.content().trim());
        return map(comments.save(comment));
    }

    @Transactional
    public void delete(Long id, Long userId) {
        comments.delete(owned(id, userId));
    }

    private Comment owned(Long id, Long userId) {
        var comment = comments.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.COMMENT_NOT_FOUND));
        if (!comment.getUser().getId().equals(userId)) {
            throw new AppException(ErrorCode.FORBIDDEN);
        }
        return comment;
    }

    private CommentResponse map(Comment comment) {
        return map(comment, List.of());
    }

    private CommentResponse map(Comment comment, List<CommentResponse> replies) {
        return new CommentResponse(
                comment.getId(),
                comment.getProblem().getId(),
                comment.getParentId(),
                comment.getUser().getId(),
                comment.getUser().getName(),
                MediaUrl.publicUrl(comment.getUser().getAvatarKey()),
                comment.getContent(),
                comment.getCreatedAt(),
                comment.getUpdatedAt(),
                replies
        );
    }
}
