package com.shawnix.seeql.dto.response.user;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRefResponse {
    private Long id;
    private String name;
}
