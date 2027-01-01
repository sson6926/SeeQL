package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "test_case")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TestCase extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "dialect_id", nullable = false)
    private ProblemDialect dialect;

    @Column(name = "seed_data_key", length = 512)
    private String seedDataKey;

    @Column(name = "expected_hash", columnDefinition = "CHAR(64)")
    private String expectedHash;

    @Column(name = "expected_output_key", length = 512)
    private String expectedOutputKey;

    @Column(name = "is_sample", nullable = false)
    private Boolean isSample;

    @Column(name = "order_index", nullable = false)
    @Builder.Default
    private Integer orderIndex = 0;
}
