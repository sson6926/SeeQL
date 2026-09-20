package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "judge_outbox")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class JudgeOutbox {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "submission_id", nullable = false, unique = true)
    private Submission submission;
    @Column(nullable = false, length = 30)
    private String routingKey;
    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String payloadJson;
    @Column(nullable = false)
    private LocalDateTime createdAt;
    private LocalDateTime publishedAt;
    @Column(nullable = false)
    private LocalDateTime nextAttemptAt;
    @Column(nullable = false)
    private int attemptCount;
    @Column(length = 1000)
    private String lastError;
}

