package com.shawnix.seeql.dto.request.user;

import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminCreateUserRequest extends CreateUserRequest {
    // Omitted or empty means the default USER role, as with self-registration.
    private List<@NotNull Long> roleIds;
}
