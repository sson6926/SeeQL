package com.shawnix.seeql.dto.request.problem;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddTestCaseRequest {
    // The seed is stored as an object in MinIO, so it is capped like a submitted
    // query; without a bound a caller can fill the bucket.
    @Size(max = 65536, message = "Seed must not exceed 65536 characters")
    private String seed;
    @NotNull
    private Boolean isSample;
    private Integer orderIndex;
}
