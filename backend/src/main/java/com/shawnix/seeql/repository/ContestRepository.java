package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.enums.ContestStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface ContestRepository extends JpaRepository<Contest, Long> {

    @Query(
        value = """
            SELECT c FROM Contest c
            JOIN FETCH c.createdBy
            WHERE c.deletedAt IS NULL
              AND (:status IS NULL OR c.status = :status)
              AND (:keyword IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
              AND (:createdById IS NULL OR c.createdBy.id = :createdById)
              AND (:viewerId IS NULL OR c.visibility = com.shawnix.seeql.enums.ContestVisibility.PUBLIC OR c.createdBy.id = :viewerId)
        """,
        countQuery = """
            SELECT COUNT(c) FROM Contest c
            WHERE c.deletedAt IS NULL
              AND (:status IS NULL OR c.status = :status)
              AND (:keyword IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
              AND (:createdById IS NULL OR c.createdBy.id = :createdById)
              AND (:viewerId IS NULL OR c.visibility = com.shawnix.seeql.enums.ContestVisibility.PUBLIC OR c.createdBy.id = :viewerId)
        """
    )
    Page<Contest> searchAdmin(
            @Param("status") ContestStatus status,
            @Param("keyword") String keyword,
            @Param("createdById") Long createdById,
            @Param("viewerId") Long viewerId,
            Pageable pageable
    );

    @Query("""
        SELECT c FROM Contest c
        WHERE c.deletedAt IS NULL
          AND (:status IS NULL OR c.status = :status)
          AND (:status IS NOT NULL OR c.status != com.shawnix.seeql.enums.ContestStatus.CANCELLED)
          AND (c.visibility = com.shawnix.seeql.enums.ContestVisibility.PUBLIC
               OR (c.visibility = com.shawnix.seeql.enums.ContestVisibility.PRIVATE
                   AND :currentUserId IS NOT NULL
                   AND EXISTS (SELECT cp.id FROM ContestParticipant cp
                               WHERE cp.contest = c AND cp.user.id = :currentUserId)))
          AND (:keyword IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
    """)
    Page<Contest> searchVisibleToUser(
            @Param("status") ContestStatus status,
            @Param("keyword") String keyword,
            @Param("currentUserId") Long currentUserId,
            Pageable pageable
    );

    Optional<Contest> findByIdAndDeletedAtIsNull(Long id);

    Optional<Contest> findBySlugAndDeletedAtIsNull(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    @Modifying
    @Query("""
        UPDATE Contest c SET c.status = com.shawnix.seeql.enums.ContestStatus.ONGOING
        WHERE c.deletedAt IS NULL
          AND c.status IN (com.shawnix.seeql.enums.ContestStatus.UPCOMING, com.shawnix.seeql.enums.ContestStatus.ENDED)
          AND c.startTime <= :now AND c.endTime > :now
    """)
    int markOngoing(@Param("now") LocalDateTime now);

    @Modifying
    @Query("""
        UPDATE Contest c SET c.status = com.shawnix.seeql.enums.ContestStatus.ENDED
        WHERE c.deletedAt IS NULL
          AND c.status IN (com.shawnix.seeql.enums.ContestStatus.UPCOMING, com.shawnix.seeql.enums.ContestStatus.ONGOING)
          AND c.endTime <= :now
    """)
    int markEnded(@Param("now") LocalDateTime now);

    @Modifying
    @Query("""
        UPDATE Contest c SET c.status = com.shawnix.seeql.enums.ContestStatus.UPCOMING
        WHERE c.deletedAt IS NULL
          AND c.status IN (com.shawnix.seeql.enums.ContestStatus.ONGOING, com.shawnix.seeql.enums.ContestStatus.ENDED)
          AND c.startTime > :now
    """)
    int markUpcoming(@Param("now") LocalDateTime now);
}
