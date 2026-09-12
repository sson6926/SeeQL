package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.enums.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {
    @Query("""
        select distinct p from Problem p
        where p.deletedAt is null
          and (:topicId is null or exists (
              select pt.id from ProblemTopic pt where pt.problemId = p.id and pt.topicId = :topicId
          ))
          and (:difficulty is null or p.difficulty = :difficulty)
          and (:keyword is null or lower(p.title) like lower(concat('%', :keyword, '%')))
        """)
    Page<Problem> search(@Param("topicId") Long topicId,
                         @Param("difficulty") Difficulty difficulty,
                         @Param("keyword") String keyword,
                         Pageable pageable);

    Optional<Problem> findByIdAndDeletedAtIsNull(Long id);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Problem p where p.id = :id and p.deletedAt is null")
    Optional<Problem> findActiveByIdForUpdate(@Param("id") Long id);
}
