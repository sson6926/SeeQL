package com.shawnix.seeql.dto.response.user;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class CreateUserResponse {
    private Long id;
    private String name;
    private String email;
    private String role;
    private List<Long> roleIds;
    private List<String> roles;
}
