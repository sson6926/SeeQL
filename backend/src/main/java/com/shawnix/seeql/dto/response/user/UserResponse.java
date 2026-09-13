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
    private java.util.List<Long> roleIds;
    private java.util.List<String> roles;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
