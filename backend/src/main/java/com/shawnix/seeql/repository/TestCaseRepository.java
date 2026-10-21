package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TestCaseRepository extends JpaRepository<TestCase, Long> {
    List<TestCase> findByProblem_Id(Long problemId);
    List<TestCase> findByProblem_IdAndIsSampleTrueOrderById(Long problemId);
    Optional<TestCase> findByIdAndProblem_Id(Long id, Long problemId);

    List<TestCase> findByDialect_IdOrderByOrderIndexAscIdAsc(Long dialectId);
    List<TestCase> findByDialect_IdAndIsSampleTrueOrderByOrderIndexAscIdAsc(Long dialectId);
    Optional<TestCase> findByIdAndDialect_Id(Long id, Long dialectId);
    long countByDialect_Id(Long dialectId);
}
