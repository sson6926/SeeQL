package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
    name = "contest_problem",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_contest_problem", columnNames = {"contest_id", "problem_id"}),
        @UniqueConstraint(name = "uk_contest_label", columnNames = {"contest_id", "label"})
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContestProblem extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "contest_id", nullable = false)
    private Contest contest;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Column(nullable = false, length = 10)
    private String label;

    @Column(nullable = false)
    @Builder.Default
    private Integer point = 0;

    @OneToMany(mappedBy = "contestProblem", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ContestProblemResult> results = new ArrayList<>();

    @OneToMany(mappedBy = "contestProblem", fetch = FetchType.LAZY)
    @Builder.Default
    private List<Submission> submissions = new ArrayList<>();
}

