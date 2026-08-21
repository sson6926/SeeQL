package com.shawnix.seeql.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "schemas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Schema extends BaseEntity {
    @Column(name = "schema_content", columnDefinition = "TEXT")
    private String schemaContent;
}
