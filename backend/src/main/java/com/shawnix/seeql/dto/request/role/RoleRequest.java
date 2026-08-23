package com.shawnix.seeql.dto.request.role;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RoleRequest {
    @NotBlank @Size(max = 50)
    @Pattern(regexp = "[A-Za-z][A-Za-z0-9_]*", message = "Role must contain only letters, numbers and underscores")
    private String name;
}
