package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "problems")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Problem extends BaseEntity {
    @Column
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private Difficulty difficulty;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private QuestionStatus status;

    @Column(name = "time_limit")
    private Long timeLimit;

    @Column(name = "memory_limit")
    private Long memoryLimit;

    @Column(name = "schema_id")
    private Long schemaId;

    @Column(name = "solution_output", columnDefinition = "TEXT")
    private String solutionOutput;
}
