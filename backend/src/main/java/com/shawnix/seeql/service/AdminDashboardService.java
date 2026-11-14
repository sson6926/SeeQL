package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.dashboard.AdminDashboardResponse;
import com.shawnix.seeql.repository.AdminDashboardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminDashboardService {
    private static final DateTimeFormatter SHORT_DATE = DateTimeFormatter.ofPattern("dd/MM");

    private final AdminDashboardRepository repository;
    private final Clock clock;

    public AdminDashboardResponse.UserStats userStats() {
        LocalDateTime now = LocalDateTime.now(clock);
        LocalDate today = now.toLocalDate();
        var row = repository.userStats(today.minusDays(today.getDayOfWeek().getValue() - 1).atStartOfDay(),
                now.minusDays(7), now);
        return new AdminDashboardResponse.UserStats(row.getTotalUsers(), row.getNewThisWeek(),
                row.getActiveLearners(), row.getContestParticipants());
    }

    public List<AdminDashboardResponse.RoleDistribution> roleDistribution() {
        var rows = repository.userRoles();
        long total = rows.stream().mapToLong(AdminDashboardRepository.RoleRow::getTotal).sum();
        Map<String, Long> counts = new HashMap<>();
        rows.forEach(row -> counts.put(row.getRoleKey(), row.getTotal()));
        List<AdminDashboardResponse.RoleDistribution> result = new ArrayList<>();
        String[] keys = {"USER", "TEACHER", "ADMIN"};
        String[] labels = {"Học viên", "Giảng viên", "Quản trị viên"};
        for (int i = 0; i < keys.length; i++) {
            long count = counts.getOrDefault(String.valueOf(i + 1), 0L);
            result.add(new AdminDashboardResponse.RoleDistribution(labels[i], keys[i], count, percent(count, total)));
        }
        if (counts.containsKey("0")) {
            long count = counts.get("0");
            result.add(new AdminDashboardResponse.RoleDistribution("Chưa phân quyền", "UNASSIGNED",
                    count, percent(count, total)));
        }
        return result;
    }

    public AdminDashboardResponse.DifficultyStats difficultyStats() {
        Map<String, AdminDashboardResponse.Difficulty> stats = repository.difficultyStats().stream()
                .collect(Collectors.toMap(AdminDashboardRepository.DifficultyRow::getDifficulty,
                        row -> new AdminDashboardResponse.Difficulty(row.getPublished(), row.getTotal(),
                                percent(row.getPublished(), row.getTotal()))));
        var empty = new AdminDashboardResponse.Difficulty(0, 0, 0);
        return new AdminDashboardResponse.DifficultyStats(stats.getOrDefault("EASY", empty),
                stats.getOrDefault("MEDIUM", empty), stats.getOrDefault("HARD", empty));
    }

    public AdminDashboardResponse.SubmissionTrends submissionTrends() {
        LocalDate today = LocalDate.now(clock);
        LocalDate first = today.minusDays(27);
        Map<LocalDate, AdminDashboardRepository.TrendRow> rows = repository
                .submissionTrends(first.atStartOfDay(), LocalDateTime.now(clock)).stream()
                .collect(Collectors.toMap(AdminDashboardRepository.TrendRow::getDay, row -> row));
        List<AdminDashboardResponse.SubmissionTrend> days = new ArrayList<>();
        for (LocalDate day = today.minusDays(6); !day.isAfter(today); day = day.plusDays(1)) {
            days.add(trend(day.getDayOfWeek().getValue() == 7 ? "CN" : "T" + (day.getDayOfWeek().getValue() + 1),
                    day.format(SHORT_DATE), null, null, List.of(day), rows));
        }
        List<AdminDashboardResponse.SubmissionTrend> weeks = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            LocalDate start = first.plusDays(i * 7L);
            LocalDate end = start.plusDays(6);
            weeks.add(trend(null, null, "Tuần " + (i + 1),
                    start.format(SHORT_DATE) + " - " + end.format(SHORT_DATE),
                    start.datesUntil(end.plusDays(1)).toList(), rows));
        }
        return new AdminDashboardResponse.SubmissionTrends(days, weeks);
    }

    private AdminDashboardResponse.SubmissionTrend trend(String day, String date, String label, String period,
            List<LocalDate> dates, Map<LocalDate, AdminDashboardRepository.TrendRow> rows) {
        long submissions = 0, accepted = 0, errors = 0;
        for (LocalDate value : dates) {
            var row = rows.get(value);
            if (row != null) {
                submissions += row.getSubmissions();
                accepted += row.getAccepted();
                errors += row.getErrorCount();
            }
        }
        return new AdminDashboardResponse.SubmissionTrend(day, date, label, period, submissions, accepted,
                errors, submissions - accepted - errors);
    }

    public List<AdminDashboardResponse.PeakHour> peakHours() {
        var rows = repository.peakHours(LocalDate.now(clock).minusDays(6).atStartOfDay(), LocalDateTime.now(clock));
        long max = rows.stream().mapToLong(AdminDashboardRepository.HourRow::getSubmissions).max().orElse(0);
        Map<Integer, Long> counts = rows.stream().collect(Collectors.toMap(
                AdminDashboardRepository.HourRow::getHour, AdminDashboardRepository.HourRow::getSubmissions));
        List<AdminDashboardResponse.PeakHour> result = new ArrayList<>();
        for (int hour = 0; hour < 24; hour++) {
            long count = counts.getOrDefault(hour, 0L);
            result.add(new AdminDashboardResponse.PeakHour(String.format("%02d:00", hour), count, percent(count, max)));
        }
        return result;
    }

    public List<AdminDashboardResponse.Contest> contests() {
        LocalDateTime now = LocalDateTime.now(clock);
        return repository.contests(now).stream().map(row -> {
            boolean ongoing = !row.getStartTime().isAfter(now);
            long minutes = Math.max(1, Duration.between(now, row.getEndTime()).toMinutes());
            String timeInfo = ongoing ? "Còn " + minutes + " phút"
                    : row.getStartTime().format(DateTimeFormatter.ofPattern("HH:mm 'ngày' dd/MM/yyyy"));
            return new AdminDashboardResponse.Contest(row.getId(), row.getTitle(), row.getSlug(),
                    ongoing ? "HAPPENING" : "UPCOMING", ongoing ? "Đang diễn ra" : "Sắp diễn ra",
                    timeInfo, Duration.between(row.getStartTime(), row.getEndTime()).toMinutes() + " phút",
                    row.getSubmittedCount(), row.getParticipantsCount(), row.getParticipantsCount());
        }).toList();
    }

    private long percent(long count, long total) {
        return total == 0 ? 0 : Math.round(100.0 * count / total);
    }
}
