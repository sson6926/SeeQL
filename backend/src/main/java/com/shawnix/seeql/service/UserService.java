package com.shawnix.seeql.service;

import com.shawnix.seeql.util.ApplicationTime;
import com.shawnix.seeql.util.MediaUrl;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.user.*;
import com.shawnix.seeql.dto.response.user.CreateUserResponse;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.entity.*;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.*;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Subquery;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {
    private static final String DEFAULT_ROLE = "USER";

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final UserRoleRepository userRoleRepository;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenRepository refreshTokens;
    private final Clock clock;

    @Transactional
    public CreateUserResponse createUser(CreateUserRequest request) {
        RoleEntity role = defaultRole();
        User saved = createUserWithRoles(request, List.of(role));
        return toCreateResponse(saved, List.of(role));
    }

    @Transactional
    public CreateUserResponse createAdminUser(AdminCreateUserRequest request) {
        List<RoleEntity> roles = resolveRoles(request.getRoleIds());
        return toCreateResponse(createUserWithRoles(request, roles), roles);
    }

    private User createUserWithRoles(CreateUserRequest request, List<RoleEntity> roles) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmail(email)) throw new AppException(ErrorCode.USER_EXISTED);
        User saved = userRepository.save(User.builder()
                .name(request.getName().trim()).email(email)
                .password(passwordEncoder.encode(request.getPassword())).build());
        for (RoleEntity role : roles) {
            userRoleRepository.save(UserRole.builder().user(saved).role(role).build());
        }
        return saved;
    }

    private List<RoleEntity> resolveRoles(List<Long> roleIds) {
        if (roleIds == null || roleIds.isEmpty()) return List.of(defaultRole());
        if (roleIds.stream().anyMatch(Objects::isNull)) throw new AppException(ErrorCode.ROLE_NOT_FOUND);
        var uniqueIds = new LinkedHashSet<>(roleIds);
        List<RoleEntity> roles = roleRepository.findAllById(uniqueIds);
        if (roles.size() != uniqueIds.size()) throw new AppException(ErrorCode.ROLE_NOT_FOUND);
        return roles;
    }

    private RoleEntity defaultRole() {
        return roleRepository.findByNameIgnoreCase(DEFAULT_ROLE)
                .orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND));
    }

    private CreateUserResponse toCreateResponse(User user, List<RoleEntity> roles) {
        List<RoleEntity> sorted = roles.stream()
                .sorted(java.util.Comparator.comparing(RoleEntity::getName)).toList();
        return CreateUserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(sorted.get(0).getName())
                .roleIds(sorted.stream().map(RoleEntity::getId).toList())
                .roles(sorted.stream().map(RoleEntity::getName).toList())
                .build();
    }

    @Transactional(readOnly = true)
    public UserResponse getUser(Long id) { return toResponse(getActiveUser(id)); }

    @Transactional(readOnly = true)
    public PaginationResponse<UserResponse> getUsers(Pageable pageable) {
        return getUsers(pageable, UserFilter.empty());
    }

    @Transactional(readOnly = true)
    public PaginationResponse<UserResponse> getUsers(Pageable pageable, UserFilter filter) {
        validateRange(filter.createdFrom(), filter.createdTo());
        validateRange(filter.updatedFrom(), filter.updatedTo());
        String name = filter.name() == null ? null : filter.name().trim();
        String role = filter.role() == null ? null : filter.role().trim();
        Specification<User> specification = (root, query, builder) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.isNull(root.get("deletedAt")));
            if (name != null && !name.isEmpty()) {
                predicates.add(builder.like(builder.lower(root.get("name")),
                        "%" + name.toLowerCase(Locale.ROOT) + "%"));
            }
            if (filter.createdFrom() != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.get("createdAt"), filter.createdFrom()));
            }
            if (filter.createdTo() != null) {
                predicates.add(builder.lessThanOrEqualTo(root.get("createdAt"), filter.createdTo()));
            }
            if (filter.updatedFrom() != null) {
                predicates.add(builder.greaterThanOrEqualTo(root.get("updatedAt"), filter.updatedFrom()));
            }
            if (filter.updatedTo() != null) {
                predicates.add(builder.lessThanOrEqualTo(root.get("updatedAt"), filter.updatedTo()));
            }
            if (role != null && !role.isEmpty()) {
                Subquery<Long> matchingRole = query.subquery(Long.class);
                var relation = matchingRole.from(UserRole.class);
                matchingRole.select(relation.get("user").get("id"))
                        .where(builder.equal(relation.get("user").get("id"), root.get("id")),
                                builder.equal(builder.upper(relation.get("role").get("name")),
                                        role.toUpperCase(Locale.ROOT)));
                predicates.add(builder.exists(matchingRole));
            }
            return builder.and(predicates.toArray(Predicate[]::new));
        };
        var page = userRepository.findAll(specification, pageable);
        Map<Long, List<RoleEntity>> roles = page.isEmpty() ? Map.of() : userRoleRepository
                .findAllByUser_IdIn(page.getContent().stream().map(User::getId).toList()).stream()
                .collect(Collectors.groupingBy(relation -> relation.getUser().getId(),
                        Collectors.mapping(UserRole::getRole, Collectors.toList())));
        return PaginationResponse.from(page, user -> toResponse(user, roles.getOrDefault(user.getId(), List.of())));
    }

    private void validateRange(LocalDateTime from, LocalDateTime to) {
        if (from != null && to != null && from.isAfter(to)) {
            throw new AppException(ErrorCode.INVALID_USER_FILTER);
        }
    }

    @Transactional
    public UserResponse updateProfile(Long id, UpdateProfileRequest request) {
        User user = getActiveUserForUpdate(id);
        if (request.getName() != null) user.setName(request.getName().trim());
        if (request.getEmail() != null) {
            String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
            if (!email.equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(email)) {
                throw new AppException(ErrorCode.USER_EXISTED);
            }
            user.setEmail(email);
        }
        return toResponse(userRepository.save(user));
    }

    @Transactional
    public void changePassword(Long id, ChangePasswordRequest request) {
        User user = getActiveUserForUpdate(id);
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        revokeRefreshTokens(id);
    }

    @Transactional
    public UserResponse assignRole(Long userId, AssignRoleRequest request) {
        return assignRole(userId, request, null);
    }

    @Transactional
    public UserResponse assignRole(Long userId, AssignRoleRequest request, Long actorId) {
        User user = getActiveUserForUpdate(userId);
        if (request.getRoleIds() == null || request.getRoleIds().isEmpty()) {
            throw new AppException(ErrorCode.INVALID_ROLE_SELECTION);
        }
        List<RoleEntity> requestedRoles = resolveRoles(request.getRoleIds());
        if (actorId != null && userId.equals(actorId)) {
            boolean keepsAdmin = requestedRoles.stream()
                    .anyMatch(role -> "ADMIN".equalsIgnoreCase(role.getName()));
            if (!keepsAdmin) {
                throw new AppException(ErrorCode.FORBIDDEN);
            }
        }
        Set<Long> requestedIds = requestedRoles.stream().map(RoleEntity::getId)
                .collect(Collectors.toSet());
        List<UserRole> currentRoles = userRoleRepository.findAllByUser_Id(userId);
        Set<Long> currentIds = currentRoles.stream().map(relation -> relation.getRole().getId())
                .collect(Collectors.toSet());
        List<UserRole> otherRoles = currentRoles.stream()
                .filter(relation -> !requestedIds.contains(relation.getRole().getId()))
                .toList();
        if (!otherRoles.isEmpty()) {
            userRoleRepository.deleteAll(otherRoles);
        }
        List<UserRole> newRoles = requestedRoles.stream()
                .filter(role -> !currentIds.contains(role.getId()))
                .map(role -> UserRole.builder().user(user).role(role).build())
                .toList();
        if (!newRoles.isEmpty()) {
            userRoleRepository.saveAll(newRoles);
        }
        if (!otherRoles.isEmpty() || !newRoles.isEmpty()) {
            revokeRefreshTokens(userId);
        }
        return toResponse(user, requestedRoles);
    }

    @Transactional
    public void softDelete(Long userId, Long actorId) {
        if (userId.equals(actorId)) throw new AppException(ErrorCode.CANNOT_DELETE_SELF);
        User user = getActiveUserForUpdate(userId);
        user.setDeletedAt(LocalDateTime.now());
        userRepository.save(user);
        revokeRefreshTokens(userId);
    }

    private User getActiveUserForUpdate(Long id) {
        return userRepository.findActiveForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    private void revokeRefreshTokens(Long userId) {
        refreshTokens.revokeAllForUser(userId,
                LocalDateTime.ofInstant(clock.instant(), ApplicationTime.ZONE));
    }

    private User getActiveUser(Long id) {
        return userRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    UserResponse toResponse(User user) {
        return toResponse(user, userRoleRepository.findAllByUser_Id(user.getId()).stream()
                .map(UserRole::getRole).toList());
    }

    private UserResponse toResponse(User user, List<RoleEntity> roles) {
        if (roles.isEmpty()) throw new AppException(ErrorCode.ROLE_NOT_FOUND);
        roles = new ArrayList<>(roles);
        roles.sort(java.util.Comparator.comparing(RoleEntity::getName));
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .avatarUrl(MediaUrl.publicUrl(user.getAvatarKey()))
                .roles(roles.stream().map(RoleEntity::getName).toList())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
