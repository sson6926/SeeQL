package com.shawnix.seeql.dto.response.user;

import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.util.MediaUrl;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRefResponse {
    private Long id;
    private String name;
    private String avatarUrl;

    public static UserRefResponse from(User user) {
        if (user == null) {
            return null;
        }
        return UserRefResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .avatarUrl(MediaUrl.publicUrl(user.getAvatarKey()))
                .build();
    }
}
