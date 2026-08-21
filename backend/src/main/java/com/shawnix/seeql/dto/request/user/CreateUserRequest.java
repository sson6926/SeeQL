package com.shawnix.seeql.dto.request.user;

import lombok.Data;

@Data
public class CreateUserRequest {
    private String name;
    private String email;
    private String password;
    private String avatar;
}
