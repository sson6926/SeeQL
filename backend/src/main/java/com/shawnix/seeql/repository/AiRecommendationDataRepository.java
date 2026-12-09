package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface AiRecommendationDataRepository extends JpaRepository<Submission, Long> {

    interface ProblemRow {
        Long getId();

        String getSlug();

        String getTitle();

        String getDifficulty();

        String getTopics();

        LocalDateTime getCreatedAt();
    }

    interface SubmissionRow {
        Long getId();

        Long getUserId();

        Long getProblemId();

        String getKind();

        String getVerdict();

        String getErrorType();

        Integer getPassedCount();

        Integer getTotalCount();

        LocalDateTime getSubmittedAt();
    }

    @Query(value = """
            select p.id as id, p.slug as slug, p.title as title, p.difficulty as difficulty,
                   group_concat(t.name order by t.name separator '||') as topics,
                   p.created_at as createdAt

            from problem p
            left join problem_topic pt on pt.problem_id = p.id
            left join topic t on t.id = pt.topic_id

            where p.status = 'PUBLISHED'
            and p.visibility = 'PUBLIC'
            and p.deleted_at is null

            group by p.id, p.slug, p.title, p.difficulty, p.created_at
            order by p.id
            """, nativeQuery = true)
    List<ProblemRow> publicProblems();

    String SUBMISSION_COLUMNS = """
            select s.id as id, s.user_id as userId, s.problem_id as problemId, s.kind as kind,
                   s.verdict as verdict,
                   case
                       when s.verdict = 'RUNTIME_ERROR'
                           and (s.error_message like '%1064%' or lower(s.error_message) like '%syntax%')
                           then 'SYNTAX'
                       when s.verdict = 'RUNTIME_ERROR' then 'RUNTIME'
                   end as errorType,
                   s.passed_count as passedCount, s.total_count as totalCount,
                   s.submitted_at as submittedAt
            from submission s
            """;

    @Query(value = SUBMISSION_COLUMNS + """
            where s.id > :afterId
            and s.status = 'COMPLETED'
            and s.contest_problem_id is null
            order by s.id
            limit :limit
            """, nativeQuery = true)
    List<SubmissionRow> practiceSubmissions(@Param("afterId") long afterId, @Param("limit") int limit);

    @Query(value = SUBMISSION_COLUMNS + """
            where s.id > :afterId
            and s.user_id = :userId
            and s.status = 'COMPLETED'
            and s.contest_problem_id is null
            order by s.id
            limit :limit
            """, nativeQuery = true)
    List<SubmissionRow> practiceSubmissionsOfUser(@Param("userId") long userId,
                                                  @Param("afterId") long afterId,
                                                  @Param("limit") int limit);
}