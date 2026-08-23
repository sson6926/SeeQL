package com.shawnix.seeql.dto.request.user;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AssignRoleRequest {
    @NotNull
    private Long roleId;
}
