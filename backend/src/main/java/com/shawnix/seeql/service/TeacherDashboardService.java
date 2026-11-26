package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.dashboard.TeacherDashboardResponse;
import com.shawnix.seeql.repository.TeacherDashboardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TeacherDashboardService {
    private static final DateTimeFormatter SHORT_DATE = DateTimeFormatter.ofPattern("dd/MM");

    private final TeacherDashboardRepository repository;
    private final Clock clock;

    public List<TeacherDashboardResponse.RecentProblem> recentProblems(Long teacherId) {
        return repository.recentProblems(teacherId).stream()
                .map(row -> new TeacherDashboardResponse.RecentProblem(row.getId(), row.getTitle(), row.getSlug(),
                        row.getDifficulty(), row.getTopic(), row.getStatus(), statusLabel(row.getStatus()),
                        row.getUpdatedAt().format(DateTimeFormatter.ofPattern("dd/MM/yyyy"))))
                .toList();
    }

    private String statusLabel(String status) {
        return switch (status) {
            case "PUBLISHED" -> "Đã xuất bản";
            case "DRAFT" -> "Bản nháp";
            case "ARCHIVED" -> "Đã lưu trữ";
            default -> status;
        };
    }

    public List<TeacherDashboardResponse.SubmissionError> submissionErrors(Long teacherId) {
        Map<String, Long> counts = repository.submissionErrors(teacherId).stream()
                .collect(Collectors.toMap(TeacherDashboardRepository.ErrorRow::getCategory,
                        TeacherDashboardRepository.ErrorRow::getTotal));
        long total = counts.values().stream().mapToLong(Long::longValue).sum();
        List<TeacherDashboardResponse.SubmissionError> result = new ArrayList<>();
        for (String category : List.of("WRONG_ANSWER", "SYNTAX_ERROR", "TIME_LIMIT_EXCEEDED", "RUNTIME_ERROR",
                "OUTPUT_LIMIT_EXCEEDED", "INTERNAL_SERVER_ERROR")) {
            long count = counts.getOrDefault(category, 0L);
            // Always include the four groups shown in the mock; add other groups when present.
            if (count > 0 || result.size() < 4) {
                result.add(new TeacherDashboardResponse.SubmissionError(errorKey(category), errorLabel(category),
                        errorEnglishLabel(category), count, percent(count, total), errorColor(category)));
            }
        }
        return result;
    }

    public List<TeacherDashboardResponse.StrugglingProblem> strugglingProblems(Long teacherId) {
        return repository.problemResults(teacherId).stream()
                .collect(Collectors.groupingBy(TeacherDashboardRepository.ProblemResultRow::getId))
                .values().stream().map(rows -> {
                    var first = rows.get(0);
                    long total = rows.stream().mapToLong(TeacherDashboardRepository.ProblemResultRow::getTotal).sum();
                    long accepted = rows.stream().filter(row -> "ACCEPTED".equals(row.getCategory()))
                            .mapToLong(TeacherDashboardRepository.ProblemResultRow::getTotal).sum();
                    String commonError = rows.stream().filter(row -> !"ACCEPTED".equals(row.getCategory()))
                            .sorted(Comparator.comparing(TeacherDashboardRepository.ProblemResultRow::getTotal).reversed()
                                    .thenComparing(TeacherDashboardRepository.ProblemResultRow::getCategory))
                            .map(row -> errorLabel(row.getCategory())).findFirst().orElse(null);
                    return new TeacherDashboardResponse.StrugglingProblem(first.getId(), first.getTitle(),
                            first.getSlug(), first.getDifficulty(), first.getTopic(), percent(accepted, total),
                            total, total - accepted, commonError);
                })
                .filter(problem -> problem.failedCount() > 0)
                .sorted(Comparator.comparingLong(TeacherDashboardResponse.StrugglingProblem::passRate)
                        .thenComparing(Comparator.comparingLong(TeacherDashboardResponse.StrugglingProblem::failedCount).reversed())
                        .thenComparingLong(TeacherDashboardResponse.StrugglingProblem::id))
                .limit(5)
                .toList();
    }

    private String errorKey(String category) {
        return switch (category) {
            case "WRONG_ANSWER" -> "wa";
            case "SYNTAX_ERROR" -> "syntax";
            case "TIME_LIMIT_EXCEEDED" -> "tle";
            case "RUNTIME_ERROR" -> "re";
            case "OUTPUT_LIMIT_EXCEEDED" -> "ole";
            default -> "internal";
        };
    }

    private String errorLabel(String category) {
        return switch (category) {
            case "WRONG_ANSWER" -> "Sai kết quả đầu ra";
            case "SYNTAX_ERROR" -> "Lỗi cú pháp SQL";
            case "TIME_LIMIT_EXCEEDED" -> "Vượt quá thời gian thực thi";
            case "RUNTIME_ERROR" -> "Lỗi thời gian chạy";
            case "OUTPUT_LIMIT_EXCEEDED" -> "Vượt giới hạn kết quả";
            default -> "Lỗi hệ thống chấm bài";
        };
    }

    private String errorEnglishLabel(String category) {
        return switch (category) {
            case "WRONG_ANSWER" -> "Wrong Answer";
            case "SYNTAX_ERROR" -> "Syntax Error";
            case "TIME_LIMIT_EXCEEDED" -> "Time Limit Exceeded";
            case "RUNTIME_ERROR" -> "Runtime Error";
            case "OUTPUT_LIMIT_EXCEEDED" -> "Output Limit Exceeded";
            default -> "Internal Server Error";
        };
    }

    private String errorColor(String category) {
        return switch (category) {
            case "WRONG_ANSWER", "INTERNAL_SERVER_ERROR" -> "error";
            case "SYNTAX_ERROR", "OUTPUT_LIMIT_EXCEEDED" -> "warning";
            case "TIME_LIMIT_EXCEEDED" -> "info";
            default -> "default";
        };
    }

    public TeacherDashboardResponse.DifficultyStats difficultyStats(Long teacherId) {
        Map<String, TeacherDashboardResponse.Difficulty> stats = repository.difficultyStats(teacherId).stream()
                .collect(Collectors.toMap(TeacherDashboardRepository.DifficultyRow::getDifficulty,
                        row -> new TeacherDashboardResponse.Difficulty(row.getPublished(), row.getTotal(),
                                percent(row.getPublished(), row.getTotal()))));
        var empty = new TeacherDashboardResponse.Difficulty(0, 0, 0);
        return new TeacherDashboardResponse.DifficultyStats(stats.getOrDefault("EASY", empty),
                stats.getOrDefault("MEDIUM", empty), stats.getOrDefault("HARD", empty));
    }

    public TeacherDashboardResponse.SubmissionTrends submissionTrends(Long teacherId) {
        LocalDate today = LocalDate.now(clock);
        LocalDate first = today.minusDays(27);
        Map<LocalDate, TeacherDashboardRepository.TrendRow> rows = repository
                .submissionTrends(teacherId, first.atStartOfDay(), LocalDateTime.now(clock)).stream()
                .collect(Collectors.toMap(TeacherDashboardRepository.TrendRow::getDay, row -> row));
        List<TeacherDashboardResponse.SubmissionTrend> days = new ArrayList<>();
        for (LocalDate day = today.minusDays(6); !day.isAfter(today); day = day.plusDays(1)) {
            days.add(trend(day.getDayOfWeek().getValue() == 7 ? "CN" : "T" + (day.getDayOfWeek().getValue() + 1),
                    day.format(SHORT_DATE), null, null, List.of(day), rows));
        }
        List<TeacherDashboardResponse.SubmissionTrend> weeks = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            LocalDate start = first.plusDays(i * 7L);
            LocalDate end = start.plusDays(6);
            weeks.add(trend(null, null, "Tuần " + (i + 1),
                    start.format(SHORT_DATE) + " - " + end.format(SHORT_DATE),
                    start.datesUntil(end.plusDays(1)).toList(), rows));
        }
        return new TeacherDashboardResponse.SubmissionTrends(days, weeks);
    }

    private TeacherDashboardResponse.SubmissionTrend trend(String day, String date, String label, String period,
            List<LocalDate> dates, Map<LocalDate, TeacherDashboardRepository.TrendRow> rows) {
        long submissions = 0, accepted = 0, errors = 0;
        for (LocalDate value : dates) {
            var row = rows.get(value);
            if (row != null) {
                submissions += row.getSubmissions();
                accepted += row.getAccepted();
                errors += row.getErrorCount();
            }
        }
        return new TeacherDashboardResponse.SubmissionTrend(day, date, label, period, submissions, accepted,
                errors, submissions - accepted - errors);
    }

    public List<TeacherDashboardResponse.Contest> contests(Long teacherId) {
        LocalDateTime now = LocalDateTime.now(clock);
        return repository.contests(teacherId, now).stream().map(row -> {
            boolean ongoing = !row.getStartTime().isAfter(now);
            long minutes = Math.max(1, Duration.between(now, row.getEndTime()).toMinutes());
            String timeInfo = ongoing ? "Còn " + minutes + " phút"
                    : row.getStartTime().format(DateTimeFormatter.ofPattern("HH:mm 'ngày' dd/MM/yyyy"));
            return new TeacherDashboardResponse.Contest(row.getId(), row.getTitle(), row.getSlug(),
                    ongoing ? "HAPPENING" : "UPCOMING", ongoing ? "Đang diễn ra" : "Sắp diễn ra",
                    timeInfo, Duration.between(row.getStartTime(), row.getEndTime()).toMinutes() + " phút",
                    row.getSubmittedCount(), row.getParticipantsCount(), row.getParticipantsCount());
        }).toList();
    }

    private long percent(long count, long total) {
        return total == 0 ? 0 : Math.round(100.0 * count / total);
    }
}
