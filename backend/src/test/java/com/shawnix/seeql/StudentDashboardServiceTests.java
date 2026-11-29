package com.shawnix.seeql;

import com.shawnix.seeql.repository.StudentDashboardRepository;
import com.shawnix.seeql.service.StudentDashboardService;
import org.junit.jupiter.api.Test;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StudentDashboardServiceTests {
    private final StudentDashboardRepository repository = mock(StudentDashboardRepository.class);
    private final StudentDashboardService service = new StudentDashboardService(repository);

    @Test
    void emptyDifficultyIncludesAllThreeGroupsWithZeroPercent() {
        when(repository.difficultyProgress(1L)).thenReturn(List.of());
        var result = service.difficultyProgress(1L);
        assertEquals(0, result.easy().percentage());
        assertEquals(0, result.medium().total());
        assertEquals(0, result.hard().solved());
    }

    @Test
    void heatmapIncludesEveryDayOfLeapYearAndPadsToFullWeeks() {
        when(repository.activity(eq(1L), any(), any())).thenReturn(List.of());
        var result = service.activity(1L, 2024);
        assertTrue(result.heatmapWeeks().stream().allMatch(week -> week.size() == 7));
        var days = result.heatmapWeeks().stream().flatMap(List::stream).toList();
        assertEquals(366, days.stream().filter(day -> day.inYear()).count());
        assertTrue(days.stream().anyMatch(day -> day.date().equals("29/02/2024")));
        assertTrue(days.stream().allMatch(day -> day.count() == 0 && day.level() == 0));
    }
}
