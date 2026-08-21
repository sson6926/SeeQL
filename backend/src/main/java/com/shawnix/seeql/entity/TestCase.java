package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "test_cases")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TestCase extends BaseEntity {
    @Column(name = "problem_id")
    private Long problemId;

    @Column(name = "seed_data", columnDefinition = "TEXT")
    private String seedData;

    @Column(name = "is_sample")
    private Boolean isSample;
}
