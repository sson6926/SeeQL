package com.shawnix.seeql;

import com.shawnix.seeql.controller.AdminDashboardController;
import com.shawnix.seeql.service.AdminDashboardService;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.context.SecurityContextHolder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

class AdminDashboardSecurityTests {
    @Configuration
    @EnableMethodSecurity
    static class Config {
        @Bean
        AdminDashboardController controller() {
            return new AdminDashboardController(mock(AdminDashboardService.class));
        }
    }

    @Test
    void allDashboardSectionsRequireAdmin() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var controller = context.getBean(AdminDashboardController.class);
            for (String role : new String[]{"USER", "TEACHER"}) {
                SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                        "test", "", AuthorityUtils.createAuthorityList("ROLE_" + role)));
                assertThrows(AccessDeniedException.class, controller::userStats);
                assertThrows(AccessDeniedException.class, controller::roleDistribution);
                assertThrows(AccessDeniedException.class, controller::difficultyStats);
                assertThrows(AccessDeniedException.class, controller::contests);
                assertThrows(AccessDeniedException.class, controller::submissionTrends);
                assertThrows(AccessDeniedException.class, controller::peakHours);
            }
            SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                    "test", "", AuthorityUtils.createAuthorityList("ROLE_ADMIN")));
            assertDoesNotThrow(controller::userStats);
        } finally {
            SecurityContextHolder.clearContext();
        }
    }
}
