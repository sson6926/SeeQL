package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TestCaseRepository extends JpaRepository<TestCase, Long> {
    List<TestCase> findByProblemId(Long problemId);

    Optional<TestCase> findByIdAndProblemId(Long id, Long problemId);
}
