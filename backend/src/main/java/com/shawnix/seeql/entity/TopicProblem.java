package com.shawnix.seeql.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "topic_problems")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TopicProblem extends BaseEntity {
    @Column(name = "topic_id")
    private Long topicId;

    @Column(name = "problem_id")
    private Long problemId;
}
