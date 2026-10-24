package com.shawnix.seeql.dto.request.problem.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaveSchemaRequest {
    @NotBlank(message = "Content is required")
    @Size(max = 65536, message = "Schema must not exceed 65536 characters")
    private String content;
}
