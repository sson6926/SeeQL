package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.TopicProblem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TopicProblemRepository extends JpaRepository<TopicProblem, Long> {
    List<TopicProblem> findByTopicId(Long topicId);

    List<TopicProblem> findByProblemId(Long problemId);
}
