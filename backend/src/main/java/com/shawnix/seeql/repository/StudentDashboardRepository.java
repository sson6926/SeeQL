package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionKind;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface StudentDashboardRepository extends JpaRepository<Submission, Long> {

    interface ActivityRow {
        LocalDate getDay();

        Long getTotal();
    }

    interface ProgressRow {
        String getLabel();

        Long getId();

        Long getTotal();

        Long getSolved();
    }

    interface RecommendationRow {
        Long getId();

        String getTitle();

        String getSlug();

        String getDifficulty();

        Long getSolves();

        String getTopic();
    }

    @Query(value = """
            select date(submitted_at) as day, count(distinct problem_id) as total
            from submission
            where user_id = :userId
            and kind = 'SUBMIT'
            and verdict = 'ACCEPTED'
            and submitted_at >= :start
            and submitted_at < :end
            group by date(submitted_at)
            order by day
            """, nativeQuery = true)
    List<ActivityRow> activity(@Param("userId") Long userId, @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query(value = """
            select date(submitted_at) as day, count(*) as total
            from submission
            where user_id = :userId
              and kind = 'SUBMIT'
              and submitted_at >= :start and submitted_at < :end
            group by date(submitted_at)
            """, nativeQuery = true)
    List<ActivityRow> dailySubmissions(@Param("userId") Long userId,
                                       @Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    long countByUser_IdAndKind(Long userId, SubmissionKind kind);

    @EntityGraph(attributePaths = {"user", "problem"})
    List<Submission> findTop5ByUser_IdAndKindOrderBySubmittedAtDescIdDesc(Long userId, SubmissionKind kind);

    @Query(value = """
            select distinct date(submitted_at) as day
            from submission
            where user_id = :userId
            and kind = 'SUBMIT'
            and submitted_at < :end
            order by day
            """, nativeQuery = true)
    List<LocalDate> activeDates(@Param("userId") Long userId, @Param("end") LocalDateTime end);

    @Query(value = """
            select count(distinct problem_id)
            from submission
            where user_id = :userId
            and kind = 'SUBMIT'
            and verdict = 'ACCEPTED'
            """, nativeQuery = true)
    long solvedCount(@Param("userId") Long userId);

    @Query(value = """
            select p.difficulty as label, count(distinct p.id) as total, count(distinct case when s.id is not null then p.id end) as solved

            from problem p
            left join submission s on s.problem_id = p.id
            and s.user_id = :userId
            and s.kind = 'SUBMIT'
            and s.verdict = 'ACCEPTED'

            where p.status = 'PUBLISHED'
            and p.visibility = 'PUBLIC'
            and p.deleted_at is null

            group by p.difficulty
            order by field(p.difficulty, 'EASY', 'MEDIUM', 'HARD')
            """, nativeQuery = true)
    List<ProgressRow> difficultyProgress(@Param("userId") Long userId);

    @Query(value = """
            select t.id as id, t.name as label, count(distinct p.id) as total, count(distinct case when s.id is not null then p.id end) as solved

            from topic t
            join problem_topic pt on pt.topic_id = t.id
            join problem p on p.id = pt.problem_id

            left join submission s on s.problem_id = p.id
            and s.user_id = :userId
            and s.kind = 'SUBMIT'
            and s.verdict = 'ACCEPTED'

            where p.status = 'PUBLISHED'
            and p.visibility = 'PUBLIC'
            and p.deleted_at is null

            group by t.id, t.name
            order by t.name
            """, nativeQuery = true)
    List<ProgressRow> topicProgress(@Param("userId") Long userId);

    @Query(value = """
            select p.id as id, p.title as title, p.slug as slug, p.difficulty as difficulty,
                   (select t.name from problem_topic pt join topic t on t.id = pt.topic_id
                    where pt.problem_id = p.id order by t.id limit 1) as topic,
                   count(distinct s.user_id) as solves

            from problem p
            left join submission s on s.problem_id = p.id
            and s.kind = 'SUBMIT'
            and s.verdict = 'ACCEPTED'

            where p.status = 'PUBLISHED'
            and p.visibility = 'PUBLIC'
            and p.deleted_at is null

            and not exists (select 1
            from submission mine
            where mine.problem_id = p.id
            and mine.user_id = :userId
            and mine.kind = 'SUBMIT'
            and mine.verdict = 'ACCEPTED')

            group by p.id, p.title, p.slug, p.difficulty

            order by field(p.difficulty, 'EASY', 'MEDIUM', 'HARD'), solves desc, p.id
            limit 6
            """, nativeQuery = true)
    List<RecommendationRow> recommendations(@Param("userId") Long userId);

    interface ContestRow {
        Long getId();
        String getTitle();
        String getSlug();
        LocalDateTime getStartTime();
        LocalDateTime getEndTime();
        Long getParticipantsCount();
    }

    @Query(value = """
            select c.id as id, c.title as title, c.slug as slug, c.start_time as startTime,
                   c.end_time as endTime, count(cp.id) as participantsCount
            from contest c left join contest_participant cp on cp.contest_id = c.id
              and cp.status = 'REGISTERED'
            where c.deleted_at is null and c.status <> 'CANCELLED' and c.end_time > :now
              and (c.visibility = 'PUBLIC' or exists (
                select 1 from contest_participant mine where mine.contest_id = c.id
                  and mine.user_id = :userId and mine.status = 'REGISTERED'))
            group by c.id, c.title, c.slug, c.start_time, c.end_time
            order by case when c.start_time <= :now then 0 else 1 end, c.start_time, c.id
            limit 5
            """, nativeQuery = true)
    List<ContestRow> upcomingContests(@Param("userId") Long userId, @Param("now") LocalDateTime now);
}
