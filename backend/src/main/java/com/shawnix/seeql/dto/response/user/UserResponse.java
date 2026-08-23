package com.shawnix.seeql.dto.response.user;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Long roleId;
    private String role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
