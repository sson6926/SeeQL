package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Comment;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    @Query(value = """
            select c from Comment c join fetch c.user
            where c.problem.id = :problemId and c.problem.deletedAt is null
            """, countQuery = """
            select count(c) from Comment c
            where c.problem.id = :problemId and c.problem.deletedAt is null
            """)
    Page<Comment> findByProblemId(Long problemId, Pageable pageable);
    @Query("""
            select c from Comment c join fetch c.user
            where c.problem.id = :problemId and c.problem.deletedAt is null and c.parentId is null
            """)
    Page<Comment> findRoots(Long problemId, Pageable pageable);

    @Query("""
            select c from Comment c join fetch c.user
            where c.problem.id = :problemId and c.parentId in :parentIds
            order by c.createdAt, c.id
            """)
    List<Comment> findReplies(Long problemId, List<Long> parentIds);
}
