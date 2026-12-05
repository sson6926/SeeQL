package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ContestParticipant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Collection;
import java.time.LocalDateTime;

@Repository
public interface ContestParticipantRepository extends JpaRepository<ContestParticipant, Long> {

    boolean existsByContestIdAndUserId(Long contestId, Long userId);

    Optional<ContestParticipant> findByContestIdAndUserId(Long contestId, Long userId);

    @Query("select cp from ContestParticipant cp where cp.contest.id = :contestId and cp.user.id = :userId")
    Optional<ContestParticipant> findParticipant(@Param("contestId") Long contestId, @Param("userId") Long userId);

    List<ContestParticipant> findByUserIdAndContestIdIn(Long userId, Collection<Long> contestIds);

    @Query("select cp.contest.id, count(cp.id) from ContestParticipant cp where cp.contest.id in :contestIds group by cp.contest.id")
    List<Object[]> countParticipantsByContestIds(@Param("contestIds") Collection<Long> contestIds);

    @Query(
        value = """
            SELECT cp FROM ContestParticipant cp
            JOIN FETCH cp.user u
            WHERE cp.contest.id = :contestId
              AND (:keyword IS NULL OR LOWER(u.name) LIKE LOWER(CONCAT('%', :keyword, '%')))
        """,
        countQuery = """
            SELECT COUNT(cp) FROM ContestParticipant cp
            WHERE cp.contest.id = :contestId
              AND (:keyword IS NULL OR LOWER(cp.user.name) LIKE LOWER(CONCAT('%', :keyword, '%')))
        """
    )
    Page<ContestParticipant> findByContestIdWithUser(
        @Param("contestId") Long contestId,
        @Param("keyword") String keyword,
        Pageable pageable
    );

    List<ContestParticipant> findByContestIdOrderByIdAsc(Long contestId);

    @Query("select cp from ContestParticipant cp join fetch cp.user where cp.contest.id = :contestId and cp.status = com.shawnix.seeql.enums.ParticipantStatus.REGISTERED order by cp.id")
    List<ContestParticipant> findRegisteredByContestId(@Param("contestId") Long contestId);

    @Query("""
        select cp from ContestParticipant cp
        join fetch cp.user
        join fetch cp.contest c
        where cp.status = com.shawnix.seeql.enums.ParticipantStatus.REGISTERED
          and c.deletedAt is null
          and c.status = com.shawnix.seeql.enums.ContestStatus.UPCOMING
          and c.startTime > :now
          and c.startTime <= :deadline
        order by c.id, cp.id
        """)
    List<ContestParticipant> findRegisteredForUpcomingContests(
            @Param("now") LocalDateTime now,
            @Param("deadline") LocalDateTime deadline);

    List<ContestParticipant> findByContestIdAndUserIdIn(Long contestId, Collection<Long> userIds);

    Optional<ContestParticipant> findByIdAndContestId(Long id, Long contestId);
}
