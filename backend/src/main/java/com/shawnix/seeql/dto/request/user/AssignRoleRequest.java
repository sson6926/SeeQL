package com.shawnix.seeql.dto.request.user;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
public class AssignRoleRequest {
    @NotEmpty
    private List<@NotNull Long> roleIds;
}
