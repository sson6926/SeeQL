import {Box, CircularProgress, Grid, MenuItem, Select, Tooltip, Typography, useTheme} from "@mui/material";
import {CalendarMonthOutlined, CheckCircleOutlineOutlined, EmojiEventsOutlined, EventAvailableOutlined} from "@mui/icons-material";
import {HEATMAP_YEAR_COUNT} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {buildYearOptions} from "@utils/dashboard/dashboardHelpers.js";
import {useStudentActivity} from "@pages/dashboard/DashboardPage/hooks/useStudentActivity.js";

const DAY_LABELS = ["T2", "", "T4", "", "T6", "", ""];
const CELL_SIZE = 12;

const summarizeActivity = (weeks) => {
    const days = weeks.flat().filter((day) => day.inYear && day.count > 0);
    return {
        totalSolved: days.reduce((sum, day) => sum + day.count, 0),
        activeDays: days.length,
        maxInDay: Math.max(0, ...days.map((day) => day.count))
    };
};

export const ActivityHeatmap = ({studentId}) => {
    const theme = useTheme();
    const {data, filters} = useStudentActivity(studentId);
    const {activity, isLoading, isError, isFetching} = data;
    const colors = theme.palette.heatmap;
    const stats = activity ? summarizeActivity(activity.heatmapWeeks) : null;

    const yearSelect = (
        <Select
            value={filters.year}
            onChange={(event) => filters.onYearChange(Number(event.target.value))}
            size="small"
            inputProps={{"aria-label": "Chọn năm rèn luyện"}}
            sx={{height: 28, fontSize: "0.75rem", fontWeight: 600, backgroundColor: "action.hover", borderRadius: 1}}
        >
            {buildYearOptions(HEATMAP_YEAR_COUNT).map((year) => (
                <MenuItem key={year} value={year} sx={{fontSize: "0.75rem", fontWeight: 600}}>{year}</MenuItem>
            ))}
        </Select>
    );

    return (
        <DashboardCard
            icon={<CalendarMonthOutlined sx={{color: "success.main", fontSize: 22}} />}
            title="Nhật ký rèn luyện"
            headerAction={yearSelect}
        >
            {isLoading && <CircularProgress size={28} sx={{alignSelf: "center", my: 4}} />}
            {isError && !activity && <CardEmptyState isError />}
            {activity && (
                <Grid container spacing={3} sx={{alignItems: "center", opacity: isFetching ? 0.6 : 1, transition: "opacity 0.2s"}}>
                    <Grid size={{xs: 12, md: 8.5}}>
                        <Box role="region" aria-label={`Lịch bài giải năm ${activity.year}`} tabIndex={0}
                            sx={{overflowX: "auto", pb: 0.5, display: "flex", gap: 0.75}}>
                            <Box sx={{display: "grid", gridTemplateRows: `repeat(7, ${CELL_SIZE}px)`, gap: "3px", pr: 0.5}}>
                                {DAY_LABELS.map((label, index) => (
                                    <Typography key={index} sx={{fontSize: "0.6875rem", fontWeight: 600, lineHeight: `${CELL_SIZE}px`, color: "text.secondary"}}>
                                        {label}
                                    </Typography>
                                ))}
                            </Box>
                            {activity.heatmapWeeks.map((week, weekIndex) => (
                                <Box key={weekIndex} sx={{display: "grid", gridTemplateRows: `repeat(7, ${CELL_SIZE}px)`, gap: "3px"}}>
                                    {week.map((day) => (
                                        <Tooltip key={day.date} title={day.inYear ? `Ngày ${day.date}: ${day.count} bài tập đã giải` : ""} arrow>
                                            <Box
                                                sx={{
                                                    width: CELL_SIZE,
                                                    height: CELL_SIZE,
                                                    borderRadius: "2px",
                                                    visibility: day.inYear ? "visible" : "hidden",
                                                    backgroundColor: colors[day.level]
                                                }}
                                            />
                                        </Tooltip>
                                    ))}
                                </Box>
                            ))}
                        </Box>
                        <Box sx={{display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.75, mt: 1.5}}>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Ít hơn
                            </Typography>
                            {colors.map((color) => (
                                <Box key={color} sx={{width: 11, height: 11, borderRadius: "2px", backgroundColor: color}} />
                            ))}
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Nhiều hơn
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid
                        size={{xs: 12, md: 3.5}}
                        sx={{display: "flex", flexDirection: "column", gap: 1.25, pl: {md: 2}, borderLeft: {md: "1px solid"}, borderColor: {md: "divider"}}}
                    >
                        <StatTile
                            icon={<CheckCircleOutlineOutlined sx={{color: "primary.main", fontSize: 22}} />}
                            label={`Tổng bài giải năm ${activity.year}`}
                            value={`${stats.totalSolved} bài tập`}
                        />
                        <StatTile
                            icon={<EventAvailableOutlined sx={{color: "success.main", fontSize: 22}} />}
                            label="Số ngày có hoạt động"
                            value={`${stats.activeDays} ngày`}
                        />
                        <StatTile
                            icon={<EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22}} />}
                            label="Kỷ lục trong một ngày"
                            value={`${stats.maxInDay} bài tập`}
                        />
                    </Grid>
                </Grid>
            )}
        </DashboardCard>
    );
};
