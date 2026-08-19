package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestCaseRepository extends JpaRepository<TestCase, Long> {
    List<TestCase> findByProblem(Problem problem);
}
