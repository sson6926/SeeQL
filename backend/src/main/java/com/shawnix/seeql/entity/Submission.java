package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "submissions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Submission extends BaseEntity {
    @Column(name = "user_id")
    private Long userId;

    @Column(name = "problem_id")
    private Long problemId;

    @Column(name = "sql_query", columnDefinition = "TEXT")
    private String sqlQuery;

    @Column(length = 50)
    private String language;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private SubmissionStatus status;

    @Enumerated(EnumType.STRING)
    @Column(length = 50)
    private Verdict verdict;

    @Column(length = 45)
    private String ip;

    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;

    @Column(name = "execution_time")
    private Long executionTime;

    @Column(name = "memory_used")
    private Long memoryUsed;

    @PrePersist
    void initializeSubmittedAt() {
        if (submittedAt == null) {
            submittedAt = LocalDateTime.now();
        }
    }
}
