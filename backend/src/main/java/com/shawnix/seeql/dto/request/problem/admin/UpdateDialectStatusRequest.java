package com.shawnix.seeql.dto.request.problem.admin;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateDialectStatusRequest {
    @NotNull(message = "isActive is required")
    private Boolean isActive;
}
