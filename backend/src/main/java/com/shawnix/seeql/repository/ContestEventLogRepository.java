package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ContestEventLog;
import com.shawnix.seeql.dto.response.contest.ContestParticipantViolationResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface ContestEventLogRepository extends JpaRepository<ContestEventLog, Long> {
    @Query("""
        select new com.shawnix.seeql.dto.response.contest.ContestParticipantViolationResponse(
            u.id, u.name, count(e.id))
        from ContestParticipant p join p.user u
        left join ContestEventLog e on e.contest.id = p.contest.id and e.user.id = u.id
        where p.contest.id = :contestId
          and (:name is null or lower(u.name) like lower(concat('%', :name, '%')) escape '!')
        group by u.id, u.name
        order by count(e.id) desc, u.name asc, u.id asc
        """)
    List<ContestParticipantViolationResponse> findParticipantViolations(
            @Param("contestId") Long contestId, @Param("name") String name);

    @EntityGraph(attributePaths = "user")
    List<ContestEventLog> findByContest_IdAndUser_IdOrderByCreatedAtDescIdDesc(Long contestId, Long userId);

    boolean existsByContest_IdAndUser_IdAndTypeAndCreatedAtAfter(Long contestId, Long userId, String type, LocalDateTime after);
}
