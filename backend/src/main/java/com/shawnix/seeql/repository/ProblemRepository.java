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
import java.util.Collection;
import java.util.List;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {
    @Query(value = """
        select distinct p from Problem p
        join fetch p.createdBy
        where p.deletedAt is null
          and p.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED
          and p.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC
          and (:topicId is null or exists (
              select pt.id from ProblemTopic pt where pt.problem.id = p.id and pt.topic.id = :topicId
          ))
          and (:difficulty is null or p.difficulty = :difficulty)
          and (:dialect is null or exists (
              select pd.id from ProblemDialect pd where pd.problem.id = p.id and pd.dialect = :dialect and pd.isActive = true
          ))
          and (:keyword is null or lower(p.title) like lower(concat('%', :keyword, '%')))
        """,
        countQuery = """
        select count(distinct p.id) from Problem p
        where p.deletedAt is null
          and p.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED
          and p.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC
          and (:topicId is null or exists (
              select pt.id from ProblemTopic pt where pt.problem.id = p.id and pt.topic.id = :topicId
          ))
          and (:difficulty is null or p.difficulty = :difficulty)
          and (:dialect is null or exists (
              select pd.id from ProblemDialect pd where pd.problem.id = p.id and pd.dialect = :dialect and pd.isActive = true
          ))
          and (:keyword is null or lower(p.title) like lower(concat('%', :keyword, '%')))
        """)
    Page<Problem> search(@Param("topicId") Long topicId,
                         @Param("difficulty") Difficulty difficulty,
                         @Param("dialect") com.shawnix.seeql.enums.SqlDialect dialect,
                         @Param("keyword") String keyword,
                         Pageable pageable);

    @Query(value = """
        select distinct p from Problem p
        join fetch p.createdBy
        where p.deletedAt is null
          and (:topicId is null or exists (
              select pt.id from ProblemTopic pt where pt.problem.id = p.id and pt.topic.id = :topicId
          ))
          and (:difficulty is null or p.difficulty = :difficulty)
          and ((:status is null and p.status <> com.shawnix.seeql.enums.QuestionStatus.ARCHIVED) or p.status = :status)
          and (:visibility is null or p.visibility = :visibility)
          and (:keyword is null or lower(p.title) like lower(concat('%', :keyword, '%')))
          and (:createdById is null or p.createdBy.id = :createdById)
          and (
              :viewerId is null
              or (:createdById is not null and p.createdBy.id = :viewerId)
              or (:status = com.shawnix.seeql.enums.QuestionStatus.ARCHIVED and p.createdBy.id = :viewerId)
              or (p.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED and (p.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC or p.createdBy.id = :viewerId))
          )
        """,
        countQuery = """
        select count(distinct p.id) from Problem p
        where p.deletedAt is null
          and (:topicId is null or exists (
              select pt.id from ProblemTopic pt where pt.problem.id = p.id and pt.topic.id = :topicId
          ))
          and (:difficulty is null or p.difficulty = :difficulty)
          and ((:status is null and p.status <> com.shawnix.seeql.enums.QuestionStatus.ARCHIVED) or p.status = :status)
          and (:visibility is null or p.visibility = :visibility)
          and (:keyword is null or lower(p.title) like lower(concat('%', :keyword, '%')))
          and (:createdById is null or p.createdBy.id = :createdById)
          and (
              :viewerId is null
              or (:createdById is not null and p.createdBy.id = :viewerId)
              or (:status = com.shawnix.seeql.enums.QuestionStatus.ARCHIVED and p.createdBy.id = :viewerId)
              or (p.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED and (p.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC or p.createdBy.id = :viewerId))
          )
        """)
    Page<Problem> searchAdmin(@Param("topicId") Long topicId,
                              @Param("difficulty") Difficulty difficulty,
                              @Param("status") com.shawnix.seeql.enums.QuestionStatus status,
                              @Param("visibility") com.shawnix.seeql.enums.ProblemVisibility visibility,
                              @Param("keyword") String keyword,
                              @Param("createdById") Long createdById,
                              @Param("viewerId") Long viewerId,
                              Pageable pageable);

    Optional<Problem> findByIdAndDeletedAtIsNull(Long id);
    Optional<Problem> findBySlugAndDeletedAtIsNull(String slug);
    boolean existsBySlugAndDeletedAtIsNull(String slug);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Problem p where p.id = :id and p.deletedAt is null")
    Optional<Problem> findActiveByIdForUpdate(@Param("id") Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Problem p where p.id in :ids and p.deletedAt is null order by p.id")
    List<Problem> findActiveByIdsForUpdate(@Param("ids") Collection<Long> ids);
}
