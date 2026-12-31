package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.comment.CommentRequest;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.service.CommentService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Import(CommentService.class)
@Testcontainers
class CommentThreadTests {
    @Container
    static final MySQLContainer MYSQL = new MySQLContainer("mysql:8.4");

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", MYSQL::getJdbcUrl);
        registry.add("spring.datasource.username", MYSQL::getUsername);
        registry.add("spring.datasource.password", MYSQL::getPassword);
        registry.add("spring.jpa.hibernate.ddl-auto", () -> "validate");
    }

    @Autowired CommentService service;
    @Autowired EntityManager em;
    @Autowired JdbcTemplate jdbc;

    @Test
    void pagesWholeThreadsAndPreservesRepliesAfterDeletion() {
        jdbc.update("""
                insert into problem (id, title, slug, question_type, difficulty, status, time_limit_ms, created_by)
                values (100, 'A', 'test-a', 'QUERY', 'EASY', 'PUBLISHED', 1000, 1),
                       (101, 'B', 'test-b', 'QUERY', 'EASY', 'PUBLISHED', 1000, 1)
                """);
        var root = service.create(100L, 1L, new CommentRequest("Root", null));
        service.create(100L, 1L, new CommentRequest("Other", null));
        var reply = service.create(100L, 1L, new CommentRequest("Reply", root.id()));
        assertThat(service.list(100L, 0, 1).getTotalElements()).isEqualTo(3);
        var page = service.threads(100L, 1, 1);
        assertThat(page.getTotalElements()).isEqualTo(2);
        assertThat(page.getContent().get(0).replies()).containsExactly(reply);
        assertThatThrownBy(() -> service.create(101L, 1L, new CommentRequest("Wrong problem", root.id())))
                .isInstanceOf(AppException.class);
        assertThatThrownBy(() -> service.create(100L, 1L, new CommentRequest("Nested", reply.id())))
                .isInstanceOf(AppException.class);
        service.delete(root.id(), 1L);
        em.flush();
        em.clear();
        assertThat(service.threads(100L, 0, 10).getContent()).anyMatch(c -> c.id().equals(reply.id()) && c.parentId() == null);
    }
}
