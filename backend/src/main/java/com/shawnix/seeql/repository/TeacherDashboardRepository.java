package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Problem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface TeacherDashboardRepository extends JpaRepository<Problem, Long> {
    String ERROR_CATEGORY = """
            case when s.verdict = 'RUNTIME_ERROR' and lower(coalesce(s.error_message, '')) like '%syntax%'
                 then 'SYNTAX_ERROR' else coalesce(s.verdict, 'INTERNAL_SERVER_ERROR') end
            """;

    // EXISTS prevents duplicate submissions when a learner has multiple roles.
    String LEARNER_SCOPE = """
            from submission s join problem p on p.id = s.problem_id
            join users u on u.id = s.user_id
            left join contest_problem cp on cp.id = s.contest_problem_id
            left join contest c on c.id = cp.contest_id
            where s.kind = 'SUBMIT' and s.user_id <> :teacherId
              and u.deleted_at is null and p.deleted_at is null
              and (p.created_by = :teacherId or (c.created_by = :teacherId and c.deleted_at is null))
              and exists (select 1 from user_role ur join role r on r.id = ur.role_id
                          where ur.user_id = s.user_id and r.name = 'USER')
            """;

    interface RecentProblemRow {
        Long getId();
        String getTitle();
        String getSlug();
        String getDifficulty();
        String getTopic();
        String getStatus();
        LocalDateTime getUpdatedAt();
    }

    interface DifficultyRow {
        String getDifficulty();
        Long getPublished();
        Long getTotal();
    }

    interface ErrorRow {
        String getCategory();
        Long getTotal();
    }

    interface ProblemResultRow extends ErrorRow {
        Long getId();
        String getTitle();
        String getSlug();
        String getDifficulty();
        String getTopic();
    }

    interface TrendRow {
        LocalDate getDay();
        Long getSubmissions();
        Long getAccepted();
        Long getErrorCount();
    }

    interface ContestRow {
        Long getId();
        String getTitle();
        String getSlug();
        LocalDateTime getStartTime();
        LocalDateTime getEndTime();
        Long getParticipantsCount();
        Long getSubmittedCount();
    }

    @Query(value = """
            select p.id as id, p.title as title, p.slug as slug, p.difficulty as difficulty,
                   p.status as status, p.updated_at as updatedAt,
                   (select t.name from problem_topic pt join topic t on t.id = pt.topic_id
                    where pt.problem_id = p.id order by t.id limit 1) as topic
            from problem p where p.created_by = :teacherId and p.deleted_at is null
            order by p.updated_at desc, p.id desc limit 5
            """, nativeQuery = true)
    List<RecentProblemRow> recentProblems(@Param("teacherId") Long teacherId);

    @Query(value = """
            select difficulty as difficulty, count(*) as total,
                   count(case when status = 'PUBLISHED' then 1 end) as published
            from problem where created_by = :teacherId and deleted_at is null group by difficulty
            """, nativeQuery = true)
    List<DifficultyRow> difficultyStats(@Param("teacherId") Long teacherId);

    @Query(value = "select " + ERROR_CATEGORY + " as category, count(*) as total " + LEARNER_SCOPE + """
              and s.status in ('COMPLETED', 'FAILED', 'INTERNAL_SERVER_ERROR')
              and (s.verdict is null or s.verdict <> 'ACCEPTED')
            group by category
            """, nativeQuery = true)
    List<ErrorRow> submissionErrors(@Param("teacherId") Long teacherId);

    @Query(value = """
            select p.id as id, p.title as title, p.slug as slug, p.difficulty as difficulty,
                   (select t.name from problem_topic pt join topic t on t.id = pt.topic_id
                    where pt.problem_id = p.id order by t.id limit 1) as topic,
            """ + ERROR_CATEGORY + " as category, count(*) as total " + LEARNER_SCOPE + """
              and s.status in ('COMPLETED', 'FAILED', 'INTERNAL_SERVER_ERROR')
            group by p.id, p.title, p.slug, p.difficulty, category
            """, nativeQuery = true)
    List<ProblemResultRow> problemResults(@Param("teacherId") Long teacherId);

    @Query(value = """
            select date(s.submitted_at) as day, count(*) as submissions,
                   count(case when s.verdict = 'ACCEPTED' then 1 end) as accepted,
                   count(case when s.status in ('COMPLETED', 'FAILED', 'INTERNAL_SERVER_ERROR')
                              and (s.verdict is null or s.verdict <> 'ACCEPTED') then 1 end) as errorCount
            """ + LEARNER_SCOPE + """
              and s.submitted_at >= :start and s.submitted_at < :end
            group by date(s.submitted_at) order by day
            """, nativeQuery = true)
    List<TrendRow> submissionTrends(@Param("teacherId") Long teacherId,
                                  @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query(value = """
            select c.id as id, c.title as title, c.slug as slug, c.start_time as startTime,
                   c.end_time as endTime,
                   (select count(*) from contest_participant cp
                    where cp.contest_id = c.id and cp.status = 'REGISTERED') as participantsCount,
                   (select count(distinct s.user_id) from submission s
                    join contest_problem p on p.id = s.contest_problem_id
                    join contest_participant cp on cp.contest_id = c.id and cp.user_id = s.user_id
                    where p.contest_id = c.id and s.kind = 'SUBMIT'
                      and cp.status = 'REGISTERED') as submittedCount
            from contest c where c.created_by = :teacherId and c.deleted_at is null
              and c.status <> 'CANCELLED' and c.end_time > :now
            order by case when c.start_time <= :now then 0 else 1 end, c.start_time, c.id
            limit 5
            """, nativeQuery = true)
    List<ContestRow> contests(@Param("teacherId") Long teacherId, @Param("now") LocalDateTime now);
}
