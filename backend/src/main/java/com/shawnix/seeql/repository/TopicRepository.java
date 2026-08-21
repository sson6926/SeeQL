package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Topic;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TopicRepository extends JpaRepository<Topic, Long> {
}
