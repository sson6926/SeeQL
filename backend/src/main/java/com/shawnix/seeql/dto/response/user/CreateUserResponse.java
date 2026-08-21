package com.shawnix.seeql.dto.response.user;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CreateUserResponse {
    private Long id;
    private String name;
    private String email;
    private String avatar;
}
