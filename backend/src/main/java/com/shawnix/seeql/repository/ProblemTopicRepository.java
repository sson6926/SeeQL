package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ProblemTopic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProblemTopicRepository extends JpaRepository<ProblemTopic, Long> {
    List<ProblemTopic> findAllByProblemId(Long problemId);

    List<ProblemTopic> findAllByTopicId(Long topicId);

    boolean existsByProblemIdAndTopicId(Long problemId, Long topicId);

    long deleteByProblemIdAndTopicId(Long problemId, Long topicId);

    long deleteAllByTopicId(Long topicId);

    long deleteAllByProblemId(Long problemId);
}
