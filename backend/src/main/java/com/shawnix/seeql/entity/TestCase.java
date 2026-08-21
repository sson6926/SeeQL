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

    @Column(name = "problem_id", nullable = false)
    private Long problemId;

    @Column(name = "seed_object_key", length = 512)
    private String seedObjectKey;

    @Column(name = "expected_output_object_key", length = 512)
    private String expectedOutputObjectKey;

    @Column(name = "is_sample", nullable = false)
    private Boolean isSample;

}
