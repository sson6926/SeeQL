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
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private Long problemId;

    @Column(columnDefinition = "TEXT")
    private String sqlQuery;

    @Column(nullable = false)
    private String language;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SubmissionStatus status;

    @Enumerated(EnumType.STRING)
    private Verdict verdict;

    @Column
    private String ip;

    @Column(nullable = false, updatable = false)
    private LocalDateTime submittedAt;

    @Column
    private Integer executionTime;

    @Column
    private Integer memoryUsed;

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}
