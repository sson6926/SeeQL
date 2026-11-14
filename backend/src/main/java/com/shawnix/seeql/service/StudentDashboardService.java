package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.dashboard.StudentDashboardResponse;
import com.shawnix.seeql.repository.StudentDashboardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Duration;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Map;
import java.util.stream.Collectors;
import java.time.ZoneOffset;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StudentDashboardService {
    private final StudentDashboardRepository repository;

    public StudentDashboardResponse.Streak streak(Long userId) {
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        Set<LocalDate> days = new HashSet<>(repository.activeDates(userId, today.plusDays(1).atStartOfDay()).stream()
                .map(java.sql.Date::toLocalDate).toList());
        int current = 0;
        LocalDate cursor = days.contains(today) ? today : today.minusDays(1);
        while (days.contains(cursor)) {
            current++;
            cursor = cursor.minusDays(1);
        }
        int longest = 0, run = 0;
        LocalDate previous = null;
        for (LocalDate day : days.stream().sorted().toList()) {
            run = previous != null && previous.plusDays(1).equals(day) ? run + 1 : 1;
            longest = Math.max(longest, run);
            previous = day;
        }
        LocalDate monday = today.minusDays(today.getDayOfWeek().getValue() - 1);
        List<StudentDashboardResponse.WeekDay> weekDays = new ArrayList<>();
        for (int i = 0; i < 7; i++) {
            weekDays.add(new StudentDashboardResponse.WeekDay(i == 6 ? "CN" : "T" + (i + 2),
                    days.contains(monday.plusDays(i))));
        }
        return new StudentDashboardResponse.Streak(current, longest, repository.solvedCount(userId), weekDays);
    }

    public StudentDashboardResponse.Activity activity(Long userId, int year) {
        LocalDate first = LocalDate.of(year, 1, 1);
        LocalDate last = LocalDate.of(year, 12, 31);
        Map<LocalDate, Long> counts = repository.activity(userId, first.atStartOfDay(), last.plusDays(1).atStartOfDay())
                .stream().collect(Collectors.toMap(row -> row.getDay().toLocalDate(),
                        StudentDashboardRepository.ActivityRow::getTotal));
        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        LocalDate cursor = first.minusDays(first.getDayOfWeek().getValue() - 1);
        List<List<StudentDashboardResponse.ActivityDay>> weeks = new ArrayList<>();
        while (!cursor.isAfter(last)) {
            List<StudentDashboardResponse.ActivityDay> week = new ArrayList<>();
            for (int i = 0; i < 7; i++) {
                boolean inYear = cursor.getYear() == year;
                long count = inYear && !cursor.isAfter(today) ? counts.getOrDefault(cursor, 0L) : 0;
                int level = count == 0 ? 0 : count == 1 ? 1 : count == 2 ? 2 : count <= 4 ? 3 : 4;
                week.add(new StudentDashboardResponse.ActivityDay(
                        cursor.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")), count, level, inYear));
                cursor = cursor.plusDays(1);
            }
            weeks.add(week);
        }
        return new StudentDashboardResponse.Activity(year, weeks);
    }

    public StudentDashboardResponse.DifficultyStats difficultyProgress(Long userId) {
        Map<String, StudentDashboardResponse.Progress> stats = repository.difficultyProgress(userId).stream()
                .collect(Collectors.toMap(StudentDashboardRepository.ProgressRow::getLabel,
                        row -> new StudentDashboardResponse.Progress(row.getSolved(), row.getTotal(),
                                row.getTotal() == 0 ? 0 : Math.round(100.0 * row.getSolved() / row.getTotal()))));
        var empty = new StudentDashboardResponse.Progress(0, 0, 0);
        return new StudentDashboardResponse.DifficultyStats(stats.getOrDefault("EASY", empty),
                stats.getOrDefault("MEDIUM", empty), stats.getOrDefault("HARD", empty));
    }

    public List<StudentDashboardResponse.TopicProgress> topicProgress(Long userId) {
        return repository.topicProgress(userId).stream()
                .map(row -> new StudentDashboardResponse.TopicProgress(
                        row.getId(), row.getLabel(), row.getSolved(), row.getTotal()))
                .toList();
    }

    public List<StudentDashboardResponse.Recommendation> recommendations(Long userId) {
        return repository.recommendations(userId).stream()
                .map(row -> new StudentDashboardResponse.Recommendation(row.getId(), row.getTitle(),
                        row.getSlug(), row.getDifficulty(), row.getTopic(), row.getSolves()))
                .toList();
    }

    public List<StudentDashboardResponse.UpcomingContest> upcomingContests(Long userId) {
        LocalDateTime now = LocalDateTime.now(ZoneOffset.UTC);
        return repository.upcomingContests(userId, now).stream().map(row -> {
            boolean ongoing = !row.getStartTime().isAfter(now);
            long minutes = Math.max(1, Duration.between(now, row.getEndTime()).toMinutes());
            String timeInfo = ongoing ? "Còn " + minutes + " phút"
                    : row.getStartTime().format(DateTimeFormatter.ofPattern("HH:mm 'ngày' dd/MM/yyyy"));
            return new StudentDashboardResponse.UpcomingContest(row.getId(), row.getTitle(), row.getSlug(),
                    ongoing ? "HAPPENING" : "UPCOMING", ongoing ? "Đang diễn ra" : "Sắp diễn ra",
                    timeInfo, Duration.between(row.getStartTime(), row.getEndTime()).toMinutes() + " phút",
                    row.getParticipantsCount());
        }).toList();
    }
}
