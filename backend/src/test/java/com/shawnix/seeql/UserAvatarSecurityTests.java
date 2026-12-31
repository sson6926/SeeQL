package com.shawnix.seeql;

import com.shawnix.seeql.controller.UserController;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.UserAvatarService;
import com.shawnix.seeql.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class UserAvatarSecurityTests {

    @Configuration
    @EnableMethodSecurity
    static class Config {
        @Bean
        UserService userService() {
            return mock(UserService.class);
        }

        @Bean
        UserAvatarService userAvatarService() {
            return mock(UserAvatarService.class);
        }

        @Bean
        UserController userController(UserService userService, UserAvatarService userAvatarService) {
            return new UserController(userService, userAvatarService);
        }
    }

    @Test
    void usersCanOnlyManageTheirOwnAvatarUnlessAdmin() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var controller = context.getBean(UserController.class);
            var avatarService = context.getBean(UserAvatarService.class);
            var file = new MockMultipartFile("file", "a.png", "image/png", new byte[]{1, 2});

            when(avatarService.uploadAvatar(eq(10L), any())).thenReturn(UserResponse.builder().id(10L).build());
            when(avatarService.deleteAvatar(10L)).thenReturn(UserResponse.builder().id(10L).build());

            // Another non-admin user is denied.
            authenticate(20L, "USER");
            assertThrows(AccessDeniedException.class, () -> controller.uploadAvatar(10L, file));
            assertThrows(AccessDeniedException.class, () -> controller.deleteAvatar(10L));
            verifyNoInteractions(avatarService);

            // Owner is allowed.
            authenticate(10L, "USER");
            assertDoesNotThrow(() -> controller.uploadAvatar(10L, file));
            assertDoesNotThrow(() -> controller.deleteAvatar(10L));

            // Admin is allowed for any user.
            authenticate(1L, "ADMIN");
            assertDoesNotThrow(() -> controller.uploadAvatar(10L, file));
            assertDoesNotThrow(() -> controller.deleteAvatar(10L));

            verify(avatarService, times(2)).uploadAvatar(eq(10L), any());
            verify(avatarService, times(2)).deleteAvatar(10L);
        } finally {
            SecurityContextHolder.clearContext();
        }
    }

    private void authenticate(Long id, String role) {
        var principal = new UserPrincipal(id, "User " + id, "user" + id + "@example.com", List.of(role));
        SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                principal, "", AuthorityUtils.createAuthorityList("ROLE_" + role)));
    }
}
