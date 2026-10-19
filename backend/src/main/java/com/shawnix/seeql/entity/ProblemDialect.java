package com.shawnix.seeql.entity;

import com.shawnix.seeql.enums.SqlDialect;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "problem_dialect",
        uniqueConstraints = @UniqueConstraint(name = "uk_problem_dialect", columnNames = {"problem_id", "dialect"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProblemDialect extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private SqlDialect dialect;

    @Column(name = "schema_content_key", nullable = false, length = 512)
    private String schemaContentKey;

    @Column(name = "solution_query_key", nullable = false, length = 512)
    private String solutionQueryKey;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean isActive = true;

    @OneToMany(mappedBy = "dialect", fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<TestCase> testCases = new ArrayList<>();
}

