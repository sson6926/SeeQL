package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.user.CreateUserRequest;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.Role;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.mapper.UserMapper;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public CreateUserResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(ErrorCode.USER_EXISTED);
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(request.getPassword())
                .role(Role.USER)
                .build();

        return userMapper.toCreateResponse(userRepository.save(user));
    }
}
