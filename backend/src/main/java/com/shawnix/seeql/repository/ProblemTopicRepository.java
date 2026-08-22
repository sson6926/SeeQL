package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ProblemTopic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProblemTopicRepository extends JpaRepository<ProblemTopic, Long> {
    List<ProblemTopic> findAllByProblemId(Long problemId);

    long deleteAllByProblemId(Long problemId);
}
