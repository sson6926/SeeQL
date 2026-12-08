package com.shawnix.seeql;

import com.shawnix.seeql.controller.AdminContestEventLogController;
import com.shawnix.seeql.dto.request.contest.CreateContestEventLogRequest;
import com.shawnix.seeql.service.ContestEventLogService;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.context.SecurityContextHolder;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

class ContestEventLogSecurityTests {
    @Configuration
    @EnableMethodSecurity
    static class Config {
        @Bean
        AdminContestEventLogController controller() {
            return new AdminContestEventLogController(mock(ContestEventLogService.class));
        }
    }

    @Test
    void allThreeEndpointsRejectStudentsAndAllowAdminAndTeacher() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var controller = context.getBean(AdminContestEventLogController.class);
            var request = new CreateContestEventLogRequest(7L, "TAB_SWITCH", "Left tab");
            SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                    "test", "", AuthorityUtils.createAuthorityList("ROLE_USER")));
            assertThrows(AccessDeniedException.class, () -> controller.create(10L, request, null));
            assertThrows(AccessDeniedException.class, () -> controller.getParticipants(10L, null, null));
            assertThrows(AccessDeniedException.class, () -> controller.getDetails(10L, 7L, null));
            SecurityContextHolder.clearContext();
            assertThrows(org.springframework.security.authentication.AuthenticationCredentialsNotFoundException.class,
                    () -> controller.getParticipants(10L, null, null));
            for (String role : List.of("ADMIN", "TEACHER")) {
                SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(
                        "test", "", AuthorityUtils.createAuthorityList("ROLE_" + role)));
                assertDoesNotThrow(() -> controller.create(10L, request, null));
                assertDoesNotThrow(() -> controller.getParticipants(10L, null, null));
                assertDoesNotThrow(() -> controller.getDetails(10L, 7L, null));
            }
        } finally {
            SecurityContextHolder.clearContext();
        }
    }
}
