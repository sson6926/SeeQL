package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionKind;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.*;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    Page<Submission> findByUser_IdAndKind(Long userId, SubmissionKind submissionKind, Pageable pageable);
    long countByUser_IdAndSubmittedAtAfter(Long userId, LocalDateTime since);
    boolean existsBySqlQueryKey(String sqlQueryKey);
    boolean existsByContestProblem_Id(Long contestProblemId);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from Submission s where s.id = :id")
    Optional<Submission> findByIdForUpdate(@Param("id") Long submissionId);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from Submission s where s.id in :ids order by s.id")
    List<Submission> findAllByIdForUpdate(@Param("ids") List<Long> submissionIds);
    @Query(value = "select id from submission where status in ('PENDING','RUNNING') and submitted_at < :cutoff order by id limit 100", nativeQuery = true)
    List<Long> findStaleSubmissionIds(@Param("cutoff") LocalDateTime staleBefore);
    @Query(value = "select id from submission where kind = 'RUN' and status in ('COMPLETED','FAILED') and finished_at < :cutoff order by id limit 100", nativeQuery = true)
    List<Long> findExpiredRunSubmissionIds(@Param("cutoff") LocalDateTime retentionCutoff);
}
