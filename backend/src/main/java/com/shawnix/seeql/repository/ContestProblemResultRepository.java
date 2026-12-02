package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ContestProblemResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ContestProblemResultRepository extends JpaRepository<ContestProblemResult, Long> {
    @Query("select r from ContestProblemResult r join fetch r.user join fetch r.contestProblem cp where cp.contest.id = :contestId")
    List<ContestProblemResult> findByContestId(@Param("contestId") Long contestId);

    Optional<ContestProblemResult> findByContestProblem_IdAndUser_Id(Long contestProblemId, Long userId);
}
