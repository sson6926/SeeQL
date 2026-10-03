package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.user.AdminCreateUserRequest;
import com.shawnix.seeql.dto.request.user.AssignRoleRequest;
import com.shawnix.seeql.dto.request.user.ChangePasswordRequest;
import com.shawnix.seeql.dto.request.user.UserFilter;
import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.RoleRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.UserRoleRepository;
import com.shawnix.seeql.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceTests {
    private UserRepository users;
    private RoleRepository roles;
    private UserRoleRepository userRoles;
    private PasswordEncoder passwords;
    private RefreshTokenRepository refreshTokens;
    private UserService service;

    @BeforeEach
    void setUp() {
        users = mock(UserRepository.class);
        roles = mock(RoleRepository.class);
        userRoles = mock(UserRoleRepository.class);
        passwords = mock(PasswordEncoder.class);
        refreshTokens = mock(RefreshTokenRepository.class);
        service = new UserService(users, roles, userRoles, passwords, refreshTokens, Clock.systemUTC());
    }

    @Test
    void adminCreationAssignsEachSelectedRoleOnce() {
        var request = adminRequest(List.of(2L, 1L, 2L));
        when(roles.findAllById(any())).thenReturn(List.of(role(2L, "ADMIN"), role(1L, "USER")));
        when(passwords.encode("Password123!")).thenReturn("hash");
        when(users.save(any(User.class))).thenAnswer(call -> {
            User user = call.getArgument(0);
            user.setId(42L);
            return user;
        });

        var response = service.createAdminUser(request);

        assertThat(response.getRoles()).containsExactly("ADMIN", "USER");
        assertThat(response.getRoleIds()).containsExactly(2L, 1L);
        assertThat(response.getEmail()).isEqualTo("admin@example.com");
        verify(userRoles, times(2)).save(any());
    }

    @Test
    void unknownRoleIsRejectedBeforeCreatingUser() {
        when(roles.findAllById(any())).thenReturn(List.of(role(2L, "ADMIN")));

        assertThatThrownBy(() -> service.createAdminUser(adminRequest(List.of(2L, 999L))))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.ROLE_NOT_FOUND));
        verify(users, never()).save(any());
    }

    @Test
    void invalidTimeRangeIsRejectedBeforeQuerying() {
        var filter = new UserFilter(null, LocalDateTime.of(2026, 2, 1, 0, 0),
                LocalDateTime.of(2026, 1, 1, 0, 0), null, null);
        assertThatThrownBy(() -> service.getUsers(PageRequest.of(0, 10), filter))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_USER_FILTER));
        var invalidUpdatedRange = new UserFilter(null, null, null,
                LocalDateTime.of(2026, 2, 1, 0, 0), LocalDateTime.of(2026, 1, 1, 0, 0));
        assertThatThrownBy(() -> service.getUsers(PageRequest.of(0, 10), invalidUpdatedRange))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_USER_FILTER));
        verify(users, never()).findAll(any(org.springframework.data.jpa.domain.Specification.class), any(org.springframework.data.domain.Pageable.class));
    }

    @Test
    void selfDeletionAndWrongCurrentPasswordRemainBlocked() {
        assertThatThrownBy(() -> service.softDelete(1L, 1L))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.CANNOT_DELETE_SELF));
        User user = User.builder().id(1L).password("stored-hash").build();
        when(users.findActiveForUpdate(1L)).thenReturn(Optional.of(user));
        var request = new ChangePasswordRequest();
        request.setCurrentPassword("wrong");
        request.setNewPassword("NewPassword123!");
        assertThatThrownBy(() -> service.changePassword(1L, request))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_CREDENTIALS));
        verify(users, never()).save(any());
    }

    @Test
    void roleAssignmentRemovesPreviousRoleAndSavesOnlyRequestedRole() {
        User user = User.builder().id(1L).build();
        RoleEntity oldRole = role(1L, "USER");
        RoleEntity requestedRole = role(2L, "ADMIN");
        UserRole oldLink = UserRole.builder().id(10L).user(user).role(oldRole).build();
        when(users.findActiveForUpdate(1L)).thenReturn(Optional.of(user));
        when(roles.findAllById(any())).thenReturn(List.of(requestedRole));
        when(userRoles.findAllByUser_Id(1L)).thenReturn(List.of(oldLink));
        var request = new AssignRoleRequest();
        request.setRoleIds(List.of(2L));

        assertThat(service.assignRole(1L, request).getRoles()).containsExactly("ADMIN");
        verify(userRoles).deleteAll(List.of(oldLink));
        verify(userRoles).saveAll(any());
        verify(refreshTokens).revokeAllForUser(eq(1L), any(LocalDateTime.class));
    }

    @Test
    void assigningTheOnlyExistingRoleDoesNotWriteOrRevokeTokens() {
        User user = User.builder().id(1L).build();
        RoleEntity requestedRole = role(2L, "ADMIN");
        UserRole link = UserRole.builder().id(10L).user(user).role(requestedRole).build();
        when(users.findActiveForUpdate(1L)).thenReturn(Optional.of(user));
        when(roles.findAllById(any())).thenReturn(List.of(requestedRole));
        when(userRoles.findAllByUser_Id(1L)).thenReturn(List.of(link));
        var request = new AssignRoleRequest();
        request.setRoleIds(List.of(2L));

        assertThat(service.assignRole(1L, request).getRoles()).containsExactly("ADMIN");
        verify(userRoles, never()).deleteAll(any());
        verify(userRoles, never()).saveAll(any());
        verifyNoInteractions(refreshTokens);
    }

    @Test
    void emptyRoleListIsRejectedWithoutChangingExistingRoles() {
        User user = User.builder().id(1L).build();
        when(users.findActiveForUpdate(1L)).thenReturn(Optional.of(user));
        var request = new AssignRoleRequest();
        request.setRoleIds(List.of());

        assertThatThrownBy(() -> service.assignRole(1L, request))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_ROLE_SELECTION));
        verifyNoInteractions(userRoles, refreshTokens);
    }

    private AdminCreateUserRequest adminRequest(List<Long> roleIds) {
        var request = new AdminCreateUserRequest();
        request.setName("Admin");
        request.setEmail("ADMIN@example.com");
        request.setPassword("Password123!");
        request.setRoleIds(roleIds);
        return request;
    }

    private RoleEntity role(Long id, String name) {
        return RoleEntity.builder().id(id).name(name).build();
    }
}
