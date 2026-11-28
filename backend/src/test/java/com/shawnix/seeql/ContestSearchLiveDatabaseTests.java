package com.shawnix.seeql;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.ContestStatus;
import com.shawnix.seeql.enums.ContestVisibility;
import com.shawnix.seeql.repository.ContestRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;
import org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase;
import org.springframework.data.domain.PageRequest;

import java.time.LocalDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@EnabledIfSystemProperty(named = "contest.live-db", matches = "true")
class ContestSearchLiveDatabaseTests {
    @Autowired EntityManager entityManager;
    @Autowired ContestRepository contests;

    @Test
    void searchIncludesPublicAndOnlyPrivateContestsWithMembership() {
        String keyword = "visibility-" + UUID.randomUUID();
        User member = user(keyword + "-member");
        User other = user(keyword + "-other");
        Contest publicContest = contest(keyword + "-public", ContestVisibility.PUBLIC, member);
        Contest joined = contest(keyword + "-joined", ContestVisibility.PRIVATE, other);
        Contest hidden = contest(keyword + "-hidden", ContestVisibility.PRIVATE, member);
        Contest deleted = contest(keyword + "-deleted", ContestVisibility.PUBLIC, member);
        deleted.setDeletedAt(LocalDateTime.now());
        Contest cancelled = contest(keyword + "-cancelled", ContestVisibility.PUBLIC, member);
        cancelled.setStatus(ContestStatus.CANCELLED);
        entityManager.persist(ContestParticipant.builder().contest(joined).user(member).build());
        entityManager.persist(ContestParticipant.builder().contest(hidden).user(other).build());
        entityManager.flush();
        entityManager.clear();

        var page = PageRequest.of(0, 20);
        assertThat(contests.searchVisibleToUser(null, keyword, null, page).getContent())
                .extracting(Contest::getId).containsExactly(publicContest.getId());
        assertThat(contests.searchVisibleToUser(null, keyword, member.getId(), page).getContent())
                .extracting(Contest::getId).containsExactlyInAnyOrder(publicContest.getId(), joined.getId());
        assertThat(contests.searchVisibleToUser(null, keyword, other.getId(), page).getContent())
                .extracting(Contest::getId).containsExactlyInAnyOrder(publicContest.getId(), hidden.getId());
        assertThat(contests.searchVisibleToUser(ContestStatus.CANCELLED, keyword, member.getId(), page).getContent())
                .extracting(Contest::getId).containsExactly(cancelled.getId());
        assertThat(contests.searchVisibleToUser(null, keyword, member.getId(), PageRequest.of(0, 1)).getTotalElements())
                .isEqualTo(2);
        assertThat(contests.searchVisibleToUser(null, keyword + "-missing", member.getId(), page).getContent()).isEmpty();
    }

    private User user(String name) {
        User user = User.builder().name("Contest search test").email(name + "@example.test")
                .password("unused").build();
        entityManager.persist(user);
        return user;
    }

    private Contest contest(String title, ContestVisibility visibility, User creator) {
        Contest contest = Contest.builder().title(title).slug(title).visibility(visibility)
                .status(ContestStatus.UPCOMING).createdBy(creator)
                .startTime(LocalDateTime.now().plusDays(1)).endTime(LocalDateTime.now().plusDays(2)).build();
        entityManager.persist(contest);
        return contest;
    }
}
