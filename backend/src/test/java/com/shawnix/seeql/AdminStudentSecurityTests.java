package com.shawnix.seeql;

import com.shawnix.seeql.controller.AdminStudentController;
import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.service.StudentDashboardService;
import com.shawnix.seeql.service.SubmissionService;
import com.shawnix.seeql.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AdminStudentSecurityTests {
    @Configuration
    @EnableMethodSecurity
    static class Config {
        @Bean
        UserService users() {
            return mock(UserService.class);
        }

        @Bean
        StudentDashboardService dashboards() {
            return mock(StudentDashboardService.class);
        }

        @Bean
        AdminStudentController controller(UserService users, StudentDashboardService dashboards) {
            return new AdminStudentController(users, dashboards, mock(SubmissionService.class));
        }
    }

    @Test
    void onlyAdminsCanReadStudentProfilesAndSubmissions() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var controller = context.getBean(AdminStudentController.class);
            var users = context.getBean(UserService.class);
            var dashboards = context.getBean(StudentDashboardService.class);
            var page = PageRequest.of(0, 20);
            for (String role : List.of("USER", "TEACHER")) {
                authenticate(role);
                assertThrows(AccessDeniedException.class, () -> controller.profile(12L));
                assertThrows(AccessDeniedException.class, () -> controller.overview(12L));
                assertThrows(AccessDeniedException.class, () -> controller.activity(12L, 2024));
                assertThrows(AccessDeniedException.class, () -> controller.history(12L, null, null, null, null, page));
            }
            verifyNoInteractions(users);

            authenticate("ADMIN");
            when(users.getUser(12L)).thenReturn(UserResponse.builder().id(12L).roles(List.of("USER")).build());
            when(users.getUser(13L)).thenReturn(UserResponse.builder().id(13L).roles(List.of("TEACHER")).build());

            assertEquals(12L, controller.profile(12L).getData().getId());
            assertDoesNotThrow(() -> controller.overview(12L));
            assertDoesNotThrow(() -> controller.activity(12L, 2024));
            verify(dashboards).activity(12L, 2024);
            assertDoesNotThrow(() -> controller.history(12L, null, null, null, null, page));
            assertThrows(AppException.class, () -> controller.profile(13L));
            assertThrows(AppException.class, () -> controller.activity(13L, 2024));
        } finally {
            SecurityContextHolder.clearContext();
        }
    }

    private void authenticate(String role) {
        SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                "test", "", AuthorityUtils.createAuthorityList("ROLE_" + role)));
    }
}
