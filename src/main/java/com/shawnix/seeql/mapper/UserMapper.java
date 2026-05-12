package com.shawnix.seeql.mapper;

import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {
    CreateUserResponse toCreateResponse(User user);
}
