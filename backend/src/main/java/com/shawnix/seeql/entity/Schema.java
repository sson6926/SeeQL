package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "problem_schema")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Schema extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "problem_id", nullable = false)
    private Long problemId;

    @Column(nullable = false)
    private String name;

    @Column(name = "schema_content_key", nullable = false, length = 512)
    private String schemaContentKey;

}
 
