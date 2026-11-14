package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface AdminDashboardRepository extends JpaRepository<User, Long> {
    interface UserStatsRow {
        Long getTotalUsers();
        Long getNewThisWeek();
        Long getActiveLearners();
        Long getContestParticipants();
    }

    interface RoleRow {
        String getRoleKey();
        Long getTotal();
    }

    interface DifficultyRow {
        String getDifficulty();
        Long getPublished();
        Long getTotal();
    }

    interface TrendRow {
        LocalDate getDay();
        Long getSubmissions();
        Long getAccepted();
        Long getErrorCount();
    }

    interface HourRow {
        Integer getHour();
        Long getSubmissions();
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
            select count(*) as totalUsers,
                   count(case when u.created_at >= :weekStart and u.created_at <= :now then 1 end) as newThisWeek,
                   count(case when exists (
                       select 1 from user_role ur join role r on r.id = ur.role_id
                       where ur.user_id = u.id and r.name = 'USER'
                   ) and exists (
                       select 1 from submission s where s.user_id = u.id and s.contest_problem_id is null
                         and s.submitted_at >= :activeSince and s.submitted_at <= :now
                   ) then 1 end) as activeLearners,
                   count(case when exists (
                       select 1 from contest_participant cp join contest c on c.id = cp.contest_id
                       where cp.user_id = u.id and cp.status = 'REGISTERED' and c.deleted_at is null
                         and c.status <> 'CANCELLED' and c.start_time <= :now and c.end_time > :now
                   ) then 1 end) as contestParticipants
            from users u where u.deleted_at is null
            """, nativeQuery = true)
    UserStatsRow userStats(@Param("weekStart") LocalDateTime weekStart,
                          @Param("activeSince") LocalDateTime activeSince, @Param("now") LocalDateTime now);

    // Assign each account its highest role so the three segments add up to total users.
    @Query(value = """
            select ranked.roleKey as roleKey, count(*) as total from (
                select u.id, coalesce(max(case r.name when 'ADMIN' then 3 when 'TEACHER' then 2
                                                     when 'USER' then 1 else 0 end), 0) as roleKey
                from users u left join user_role ur on ur.user_id = u.id
                left join role r on r.id = ur.role_id where u.deleted_at is null group by u.id
            ) ranked group by ranked.roleKey
            """, nativeQuery = true)
    List<RoleRow> userRoles();

    @Query(value = """
            select difficulty as difficulty, count(*) as total,
                   count(case when status = 'PUBLISHED' then 1 end) as published
            from problem where deleted_at is null group by difficulty
            """, nativeQuery = true)
    List<DifficultyRow> difficultyStats();

    @Query(value = """
            select date(submitted_at) as day, count(*) as submissions,
                   count(case when verdict = 'ACCEPTED' then 1 end) as accepted,
                   count(case when status in ('COMPLETED', 'FAILED', 'INTERNAL_SERVER_ERROR')
                              and (verdict is null or verdict <> 'ACCEPTED') then 1 end) as errorCount
            from submission where kind = 'SUBMIT' and submitted_at >= :start and submitted_at < :end
            group by date(submitted_at) order by day
            """, nativeQuery = true)
    List<TrendRow> submissionTrends(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query(value = """
            select hour(submitted_at) as hour, count(*) as submissions
            from submission where kind = 'SUBMIT' and submitted_at >= :start and submitted_at < :end
            group by hour(submitted_at) order by hour
            """, nativeQuery = true)
    List<HourRow> peakHours(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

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
            from contest c where c.deleted_at is null and c.status <> 'CANCELLED' and c.end_time > :now
            order by case when c.start_time <= :now then 0 else 1 end, c.start_time, c.id
            limit 5
            """, nativeQuery = true)
    List<ContestRow> contests(@Param("now") LocalDateTime now);
}
