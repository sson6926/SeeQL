package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ContestProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ContestProblemRepository extends JpaRepository<ContestProblem, Long> {

    List<ContestProblem> findByContestIdOrderByLabelAsc(Long contestId);

    Optional<ContestProblem> findByContest_SlugAndLabelIgnoreCaseAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNull(String slug, String label);

    List<ContestProblem> findByContest_SlugAndContest_DeletedAtIsNullAndProblem_DeletedAtIsNullOrderByLabelAsc(String slug);

    Optional<ContestProblem> findByIdAndContestId(Long id, Long contestId);

    boolean existsByContestIdAndProblemId(Long contestId, Long problemId);

    boolean existsByContestIdAndLabelIgnoreCase(Long contestId, String label);

    boolean existsByContestIdAndLabelIgnoreCaseAndIdNot(Long contestId, String label, Long id);
    boolean existsByProblem_IdAndContest_DeletedAtIsNull(Long problemId);
}

