package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Comment;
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
}
