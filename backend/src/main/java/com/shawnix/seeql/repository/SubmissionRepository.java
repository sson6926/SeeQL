package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.Verdict;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDateTime;
import java.util.*;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    @Query(value = "select s from Submission s join fetch s.user u join fetch s.problem p join fetch s.contestProblem cp join fetch cp.contest c where c.id = :contestId and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT and (:userId is null or u.id = :userId)",
            countQuery = "select count(s) from Submission s where s.contestProblem.contest.id = :contestId and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT and (:userId is null or s.user.id = :userId)")
    Page<Submission> findContestSubmissions(@Param("contestId") Long contestId, @Param("userId") Long userId, Pageable pageable);

    @Query("select s from Submission s join fetch s.user u join fetch s.problem p join fetch s.contestProblem cp join fetch cp.contest c where c.slug = :slug and c.deletedAt is null and s.id = :submissionId and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT")
    Optional<Submission> findContestSubmission(@Param("slug") String slug, @Param("submissionId") Long submissionId);

    @Query("select s from Submission s join fetch s.user u join fetch s.contestProblem cp where cp.contest.id = :contestId and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT and s.submittedAt < :cutoff order by s.id asc")
    List<Submission> findContestSubmissionsBefore(@Param("contestId") Long contestId, @Param("cutoff") LocalDateTime cutoff);

    interface IcpcSubmission {
        Long getUserId();
        Long getContestProblemId();
        Integer getProblemPoints();
        LocalDateTime getSubmittedAt();
        com.shawnix.seeql.enums.Verdict getVerdict();
    }

    @Query("""
            select s.user.id as userId, s.contestProblem.id as contestProblemId,
                   s.contestProblem.point as problemPoints,
                   s.submittedAt as submittedAt, s.verdict as verdict
            from Submission s
            where s.contestProblem.contest.id = :contestId
              and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT
              and s.status = com.shawnix.seeql.enums.SubmissionStatus.COMPLETED
              and s.verdict is not null
              and s.submittedAt >= :startTime and s.submittedAt < :endTime
              and (:freezeTime is null or s.submittedAt < :freezeTime)
            order by s.submittedAt, s.id
            """)
    List<IcpcSubmission> findIcpcSubmissions(@Param("contestId") Long contestId,
                                             @Param("startTime") LocalDateTime startTime,
                                             @Param("endTime") LocalDateTime endTime,
                                             @Param("freezeTime") LocalDateTime freezeTime);

    @EntityGraph(attributePaths = {"user", "problem"})
    Page<Submission> findByUser_IdAndKind(Long userId, SubmissionKind submissionKind, Pageable pageable);
    @EntityGraph(attributePaths = {"user", "problem"})
    Page<Submission> findByProblem_IdAndKind(Long problemId, SubmissionKind submissionKind, Pageable pageable);
    @EntityGraph(attributePaths = {"user", "problem"})
    Page<Submission> findByProblem_IdAndUser_IdAndKind(Long problemId, Long userId, SubmissionKind submissionKind, Pageable pageable);

    @EntityGraph(attributePaths = {"user", "problem"})
    @Query("""
            select s from Submission s
            where s.user.id = :userId
              and s.kind = com.shawnix.seeql.enums.SubmissionKind.SUBMIT
              and (:contest is null or (:contest = true and s.contestProblem is not null)
                                   or (:contest = false and s.contestProblem is null))
              and (:verdict is null or s.verdict = :verdict)
              and (:from is null or s.submittedAt >= :from)
              and (:until is null or s.submittedAt < :until)
            """)
    Page<Submission> searchStudentHistory(
            @Param("userId") Long userId,
            @Param("contest") Boolean contest,
            @Param("verdict") Verdict verdict,
            @Param("from") LocalDateTime from,
            @Param("until") LocalDateTime until,
            Pageable pageable);

    @Query(
            value = """
                select s from Submission s
                join fetch s.user u
                join fetch s.problem p
                where s.contestProblem is null
                  and s.kind = :kind
                  and (:problemId is null or p.id = :problemId)
                  and (:userId is null or u.id = :userId)
                  and (
                      :teacherId is null
                      or p.createdBy.id = :teacherId
                      or (p.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED
                          and p.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC)
                  )
            """,
            countQuery = """
                select count(s) from Submission s
                where s.contestProblem is null
                  and s.kind = :kind
                  and (:problemId is null or s.problem.id = :problemId)
                  and (:userId is null or s.user.id = :userId)
                  and (
                      :teacherId is null
                      or s.problem.createdBy.id = :teacherId
                      or (s.problem.status = com.shawnix.seeql.enums.QuestionStatus.PUBLISHED
                          and s.problem.visibility = com.shawnix.seeql.enums.ProblemVisibility.PUBLIC)
                  )
            """
    )
    Page<Submission> searchPracticeHistory(
            @Param("problemId") Long problemId,
            @Param("kind") SubmissionKind kind,
            @Param("userId") Long userId,
            @Param("teacherId") Long teacherId,
            Pageable pageable
    );
    long countByUser_IdAndSubmittedAtAfter(Long userId, LocalDateTime since);
    boolean existsBySqlQueryKey(String sqlQueryKey);
    boolean existsByContestProblem_Id(Long contestProblemId);
    @Query(value = "select * from submission where status = 'PENDING' and published_at is null and judge_job_payload is not null order by id", nativeQuery = true)
    List<Submission> findUnpublishedJudgeJobs();
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from Submission s where s.id = :id")
    Optional<Submission> findByIdForUpdate(@Param("id") Long submissionId);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from Submission s where s.id in :ids order by s.id")
    List<Submission> findAllByIdForUpdate(@Param("ids") List<Long> submissionIds);
    @Query(value = "select id from submission where status in ('PENDING','RUNNING') and submitted_at < :cutoff order by id limit 100", nativeQuery = true)
    List<Long> findStaleSubmissionIds(@Param("cutoff") LocalDateTime staleBefore);
}
