package com.shawnix.seeql.entity;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.enums.SubmissionKind;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "submission")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private SubmissionKind kind;

    private LocalDateTime finishedAt;

    private Integer passedCount;

    private Integer totalCount;

    @Column(length = 2000)
    private String errorMessage;

    public boolean isTerminal() {
        return status == SubmissionStatus.COMPLETED
                || status == SubmissionStatus.FAILED
                || status == SubmissionStatus.INTERNAL_SERVER_ERROR;
    }

    @Column(name = "sql_query_key", nullable = false, length = 512)
    private String sqlQueryKey;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private SqlDialect dialect;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private SubmissionStatus status;

    @Enumerated(EnumType.STRING)
    @Column(length = 40)
    private Verdict verdict;

    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private LocalDateTime submittedAt;

    @Column(name = "judge_job_payload", columnDefinition = "LONGTEXT")
    private String judgeJobPayload;

    @Column(name = "published_at")
    private LocalDateTime publishedAt;

    @Column(name = "execution_time_ms")
    private Long executionTimeMs;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "contest_problem_id")
    private ContestProblem contestProblem;

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now(ApplicationTime.ZONE);
    }
}
