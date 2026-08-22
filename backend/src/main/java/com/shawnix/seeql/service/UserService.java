package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.user.CreateUserRequest;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.RoleRepository;
import com.shawnix.seeql.repository.UserRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private static final String DEFAULT_ROLE = "USER";

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final UserRoleRepository userRoleRepository;

    @Transactional
    public CreateUserResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(ErrorCode.USER_EXISTED);
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(request.getPassword())
                .build();

            User savedUser = userRepository.save(user);
            RoleEntity defaultRole = roleRepository.findByName(DEFAULT_ROLE)
                    .orElseThrow(() -> new IllegalStateException("Default USER role is not initialized"));

            userRoleRepository.save(UserRole.builder()
                    .userId(savedUser.getId())
                    .roleId(defaultRole.getId())
                    .build());

            return CreateUserResponse.builder()
                .id(savedUser.getId())
                .name(savedUser.getName())
                .email(savedUser.getEmail())
                .role(defaultRole.getName())
                .build();
    }
}
