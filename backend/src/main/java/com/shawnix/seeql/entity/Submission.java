package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.enums.Verdict;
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

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "problem_id", nullable = false)
    private Long problemId;

    @Column(name = "sql_query_object_key", nullable = false, length = 512)
    private String sqlQueryObjectKey;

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
    private String ip;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private LocalDateTime submittedAt;

    @Column(name = "execution_time_ms")
    private Long executionTime;

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}
