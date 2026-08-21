package com.shawnix.seeql.dto.response.problem;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SchemaResponse {

    private Long id;
    private String name;
    private String schemaContentKey;
    private Long problemId;
    private LocalDateTime createdAt;
}
