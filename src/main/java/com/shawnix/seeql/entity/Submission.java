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

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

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
