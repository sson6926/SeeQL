package com.shawnix.seeql;

import com.shawnix.seeql.controller.TeacherDashboardController;
import com.shawnix.seeql.security.UserPrincipal;
import com.shawnix.seeql.service.TeacherDashboardService;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

class TeacherDashboardSecurityTests {
    @Configuration
    @EnableMethodSecurity
    static class Config {
        @Bean
        TeacherDashboardController controller() {
            return new TeacherDashboardController(mock(TeacherDashboardService.class));
        }
    }

    @Test
    void allSectionsRequireTeacherRole() {
        UserPrincipal user = new UserPrincipal(7L, "teacher@example.test", "", List.of("TEACHER"));
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var controller = context.getBean(TeacherDashboardController.class);
            for (String role : List.of("USER", "ADMIN")) {
                SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                        "test", "", AuthorityUtils.createAuthorityList("ROLE_" + role)));
                assertThrows(AccessDeniedException.class, () -> controller.recentProblems(user));
                assertThrows(AccessDeniedException.class, () -> controller.contests(user));
                assertThrows(AccessDeniedException.class, () -> controller.difficultyStats(user));
                assertThrows(AccessDeniedException.class, () -> controller.submissionErrors(user));
                assertThrows(AccessDeniedException.class, () -> controller.strugglingProblems(user));
                assertThrows(AccessDeniedException.class, () -> controller.submissionTrends(user));
            }
            SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                    "test", "", AuthorityUtils.createAuthorityList("ROLE_TEACHER")));
            assertDoesNotThrow(() -> controller.recentProblems(user));
        } finally {
            SecurityContextHolder.clearContext();
        }
    }
}
