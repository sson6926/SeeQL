package com.shawnix.seeql.entity;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Table(name = "schemas")
public class Schema {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String schemaObjectKey;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
