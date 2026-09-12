package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {
    private static final String DEFAULT_ROLE = "USER";

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final UserRoleRepository userRoleRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public CreateUserResponse createUser(CreateUserRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) throw new AppException(ErrorCode.USER_EXISTED);
        User saved = userRepository.save(User.builder()
                .name(request.getName().trim()).email(email)
                .password(passwordEncoder.encode(request.getPassword())).build());

        RoleEntity role = roleRepository.findByNameIgnoreCase(DEFAULT_ROLE)
                .orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND));
        userRoleRepository.save(UserRole.builder()
                .user(saved)
                .role(role)
                .build());

        return CreateUserResponse.builder()
                .id(saved.getId())
                .name(saved.getName())
                .email(saved.getEmail())
                .role(role.getName())
                .build();
    }

    @Transactional(readOnly = true)
    public UserResponse getUser(Long id) { return toResponse(getActiveUser(id)); }

    @Transactional(readOnly = true)
    public PaginationResponse<UserResponse> getUsers(Pageable pageable) {
        var page = userRepository.findAllByDeletedAtIsNull(pageable);
        Map<Long, RoleEntity> roles = page.isEmpty() ? Map.of() : userRoleRepository
                .findAllByUser_IdIn(page.getContent().stream().map(User::getId).toList()).stream()
                .collect(Collectors.toMap(relation -> relation.getUser().getId(), UserRole::getRole));
        return PaginationResponse.from(page, user -> toResponse(user, roles.get(user.getId())));
    }

    @Transactional
    public UserResponse updateProfile(Long id, UpdateProfileRequest request) {
        User user = getActiveUser(id);
        if (request.getName() != null) user.setName(request.getName().trim());
        if (request.getEmail() != null) {
            String email = request.getEmail().trim().toLowerCase();
            if (!email.equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(email)) {
                throw new AppException(ErrorCode.USER_EXISTED);
            }
            user.setEmail(email);
        }
        return toResponse(userRepository.save(user));
    }

    @Transactional
    public void changePassword(Long id, ChangePasswordRequest request) {
        User user = getActiveUser(id);
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Transactional
    public UserResponse assignRole(Long userId, AssignRoleRequest request) {
        User user = userRepository.findActiveByIdForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        RoleEntity role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND));
        UserRole relation = userRoleRepository.findByUser_Id(userId)
                .orElseGet(() -> UserRole.builder().user(user).build());
        relation.setRole(role);
        userRoleRepository.save(relation);
        return toResponse(user);
    }

    @Transactional
    public void softDelete(Long userId, Long actorId) {
        if (userId.equals(actorId)) throw new AppException(ErrorCode.CANNOT_DELETE_SELF);
        User user = getActiveUser(userId);
        user.setDeletedAt(LocalDateTime.now());
        userRepository.save(user);
    }

    private User getActiveUser(Long id) {
        return userRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    private UserResponse toResponse(User user) {
        RoleEntity role = userRoleRepository.findByUser_Id(user.getId())
                .orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND)).getRole();
        return toResponse(user, role);
    }

    private UserResponse toResponse(User user, RoleEntity role) {
        if (role == null) throw new AppException(ErrorCode.ROLE_NOT_FOUND);
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .roleId(role.getId())
                .role(role.getName())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
