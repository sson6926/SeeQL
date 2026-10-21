package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "problem")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Problem extends SoftDeletableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, unique = true, length = 300)
    private String slug;

    @Column(name = "content_key", length = 512)
    private String contentKey;

    @Enumerated(EnumType.STRING)
    @Column(name = "question_type", nullable = false, length = 30)
    private QuestionType questionType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Difficulty difficulty;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private QuestionStatus status;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private ProblemVisibility visibility = ProblemVisibility.PUBLIC;

    @Column(name = "time_limit_ms", nullable = false)
    private Long timeLimit;

    @Column(name = "solution_query_key", length = 512)
    private String solutionQueryKey;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "created_by", nullable = false)
    private User createdBy;

    @OneToMany(mappedBy = "problem", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private java.util.List<ProblemDialect> dialects = new java.util.ArrayList<>();

    @OneToMany(mappedBy = "problem", fetch = FetchType.LAZY)
    @Builder.Default
    private java.util.List<Submission> submissions = new java.util.ArrayList<>();
}
