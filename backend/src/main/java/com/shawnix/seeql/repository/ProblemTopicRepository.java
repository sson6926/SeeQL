package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ProblemTopic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Collection;
import java.util.List;

public interface ProblemTopicRepository extends JpaRepository<ProblemTopic, Long> {
    List<ProblemTopic> findAllByProblem_Id(Long problemId);
    long deleteAllByTopic_Id(Long topicId);

    @Query("select pt from ProblemTopic pt join fetch pt.topic where pt.problem.id in :problemIds")
    List<ProblemTopic> findWithTopicsByProblemIds(@Param("problemIds") Collection<Long> problemIds);
}
