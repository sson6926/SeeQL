package com.shawnix.seeql;

import com.shawnix.seeql.repository.TeacherDashboardRepository;
import com.shawnix.seeql.service.TeacherDashboardService;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TeacherDashboardServiceTests {
    private final TeacherDashboardRepository repository = mock(TeacherDashboardRepository.class);
    private final TeacherDashboardService service = new TeacherDashboardService(repository,
            Clock.fixed(Instant.parse("2026-11-14T12:00:00Z"), ZoneOffset.UTC));

    @Test
    void emptyDashboardHasFourErrorGroupsAndCompleteCalendarBuckets() {
        when(repository.submissionErrors(7L)).thenReturn(List.of());
        when(repository.difficultyStats(7L)).thenReturn(List.of());
        when(repository.submissionTrends(eq(7L), any(), any())).thenReturn(List.of());
        assertEquals(4, service.submissionErrors(7L).size());
        assertTrue(service.submissionErrors(7L).stream().allMatch(row -> row.percentage() == 0));
        assertEquals(0, service.difficultyStats(7L).easy().total());
        assertEquals(7, service.submissionTrends(7L).last7Days().size());
        assertEquals(4, service.submissionTrends(7L).last4Weeks().size());
    }

    @Test
    void errorDistributionIncludesSystemAndOutputLimitErrorsWithoutDroppingCounts() {
        var syntax = mock(TeacherDashboardRepository.ErrorRow.class);
        when(syntax.getCategory()).thenReturn("SYNTAX_ERROR");
        when(syntax.getTotal()).thenReturn(3L);
        var internal = mock(TeacherDashboardRepository.ErrorRow.class);
        when(internal.getCategory()).thenReturn("INTERNAL_SERVER_ERROR");
        when(internal.getTotal()).thenReturn(1L);
        when(repository.submissionErrors(7L)).thenReturn(List.of(syntax, internal));
        var result = service.submissionErrors(7L);
        assertEquals(4, result.stream().mapToLong(row -> row.count()).sum());
        assertEquals(75, result.stream().filter(row -> row.key().equals("syntax")).findFirst().orElseThrow().percentage());
        assertEquals(25, result.stream().filter(row -> row.key().equals("internal")).findFirst().orElseThrow().percentage());
    }
}
