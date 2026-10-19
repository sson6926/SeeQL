package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.enums.SqlDialect;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProblemDialectRepository extends JpaRepository<ProblemDialect, Long> {
    Optional<ProblemDialect> findByProblem_IdAndDialect(Long problemId, SqlDialect dialect);

    Optional<ProblemDialect> findByProblem_IdAndDialectAndIsActiveTrue(Long problemId, SqlDialect dialect);

    List<ProblemDialect> findByProblem_Id(Long problemId);

    List<ProblemDialect> findByProblem_IdAndIsActiveTrue(Long problemId);
}

