package com.shawnix.seeql.dto.request.problem;

import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateTestCaseRequest {
    // Optional (omitted means unchanged), but when sent it is bounded like the
    // create payload because it replaces the object in MinIO.
    @Size(max = 65536, message = "Seed must not exceed 65536 characters")
    private String seed;
    private Boolean isSample;
    private Integer orderIndex;
}
