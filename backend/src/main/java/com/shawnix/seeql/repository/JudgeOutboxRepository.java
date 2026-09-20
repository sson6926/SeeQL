package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.JudgeOutbox;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.*;

public interface JudgeOutboxRepository extends JpaRepository<JudgeOutbox, Long> {
    @Query(value = """
        select o.* from judge_outbox o join submission s on s.id = o.submission_id
        where o.published_at is null and o.next_attempt_at <= :now
        and s.status = 'PENDING' order by o.id limit 1 for update skip locked
        """, nativeQuery = true)
    Optional<JudgeOutbox> findNextUnpublishedForUpdate(@Param("now") LocalDateTime currentTime);
}
