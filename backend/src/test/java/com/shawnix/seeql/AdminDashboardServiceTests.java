package com.shawnix.seeql;

import com.shawnix.seeql.repository.AdminDashboardRepository;
import com.shawnix.seeql.service.AdminDashboardService;
import org.junit.jupiter.api.Test;
import java.time.LocalDate;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AdminDashboardServiceTests {
    private final AdminDashboardRepository repository = mock(AdminDashboardRepository.class);
    private final AdminDashboardService service = new AdminDashboardService(repository,
            Clock.fixed(Instant.parse("2026-11-14T12:00:00Z"), ZoneOffset.UTC));

    @Test
    void trendsFillMissingDaysAndKeepPendingSeparateFromErrors() {
        var row = mock(AdminDashboardRepository.TrendRow.class);
        when(row.getDay()).thenReturn(LocalDate.of(2026, 11, 14));
        when(row.getSubmissions()).thenReturn(10L);
        when(row.getAccepted()).thenReturn(6L);
        when(row.getErrorCount()).thenReturn(3L);
        when(repository.submissionTrends(any(), any())).thenReturn(List.of(row));
        var result = service.submissionTrends();
        assertEquals(7, result.last7Days().size());
        assertEquals(4, result.last4Weeks().size());
        assertEquals(0, result.last7Days().get(0).submissions());
        assertEquals(1, result.last7Days().get(6).pendingCount());
        assertEquals(10, result.last4Weeks().get(3).submissions());
    }

    @Test
    void hoursNormalizeAgainstPeakAndIncludeEmptyHours() {
        var row = mock(AdminDashboardRepository.HourRow.class);
        when(row.getHour()).thenReturn(8);
        when(row.getSubmissions()).thenReturn(42L);
        when(repository.peakHours(any(), any())).thenReturn(List.of(row));
        var result = service.peakHours();
        assertEquals(24, result.size());
        assertEquals(100, result.get(8).percentage());
        assertEquals(0, result.get(0).percentage());
    }

    @Test
    void emptyDataHasAllGroupsAndZeroPercentages() {
        when(repository.userRoles()).thenReturn(List.of());
        when(repository.difficultyStats()).thenReturn(List.of());
        assertEquals(3, service.roleDistribution().size());
        assertTrue(service.roleDistribution().stream().allMatch(row -> row.percentage() == 0));
        assertEquals(0, service.difficultyStats().easy().percentage());
        assertEquals(0, service.difficultyStats().medium().total());
        assertEquals(0, service.difficultyStats().hard().solved());
    }
}
