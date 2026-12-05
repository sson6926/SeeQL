package com.shawnix.seeql.dto.response.user;

import com.shawnix.seeql.entity.User;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRefResponse {
    private Long id;
    private String name;

    public static UserRefResponse from(User user) {
        if (user == null) {
            return null;
        }
        return UserRefResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .build();
    }
}
