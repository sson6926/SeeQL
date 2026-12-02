import {useMemo, useState} from "react";
import {Box, Grid, MenuItem, Select, Tooltip, Typography, useTheme} from "@mui/material";
import {CalendarMonthOutlined, CheckCircleOutlineOutlined, EmojiEventsOutlined, EventAvailableOutlined} from "@mui/icons-material";

const HEATMAP_COLORS = {
    light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
    dark: ["#2d333b", "#0e4429", "#006d32", "#26a641", "#39d353"]
};

const DAY_LABELS = ["T2", "", "T4", "", "T6", "", ""];
const DEFAULT_YEARS = [2026, 2025, 2024, 2023, 2022];

export const ActivityHeatmap = ({
    weeks = [],
    dataByYear,
    years,
    selectedYear: controlledYear,
    onYearChange,
    title = "Nhật ký rèn luyện",
    statLabel = "Tổng bài giải trong năm",
    unit = "bài tập",
    tooltipFormatter = (count, date) => `Ngày ${date}: ${count} bài tập đã giải`
}) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    const colors = isDark ? HEATMAP_COLORS.dark : HEATMAP_COLORS.light;
    const [internalYear, setInternalYear] = useState(() => new Date().getFullYear());
    const selectedYear = controlledYear ?? internalYear;

    const handleYearChange = (nextYear) => {
        if (controlledYear === undefined) setInternalYear(nextYear);
        onYearChange?.(nextYear);
    };

    const yearsList = years || (dataByYear ? Object.keys(dataByYear).map(Number).sort((a, b) => b - a) : DEFAULT_YEARS);
    const activeWeeks = dataByYear?.[selectedYear] || weeks;

    const yearStats = useMemo(() => {
        let totalSolvedYear = 0;
        let activeDaysYear = 0;
        let maxCountInDay = 0;

        activeWeeks.forEach((week) => {
            week.forEach((day) => {
                if (day.inYear && day.count > 0) {
                    totalSolvedYear += day.count;
                    activeDaysYear += 1;
                    if (day.count > maxCountInDay) {
                        maxCountInDay = day.count;
                    }
                }
            });
        });

        return {totalSolvedYear, activeDaysYear, maxCountInDay};
    }, [activeWeeks]);

    return (
        <Box
            sx={{
                p: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <CalendarMonthOutlined sx={{color: "success.main", fontSize: 22}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        {title}
                    </Typography>
                </Box>

                <Select
                    value={selectedYear}
                    onChange={(e) => handleYearChange(Number(e.target.value))}
                    size="small"
                    aria-label="Chọn năm rèn luyện"
                    slotProps={{
                        paper: {
                            sx: {
                                maxHeight: 220,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                boxShadow: isDark ? "0 8px 24px rgba(0,0,0,0.5)" : "0 8px 24px rgba(0,0,0,0.08)",
                                "& .MuiMenuItem-root": {fontSize: "0.75rem", fontWeight: 600, py: 0.6, "&.Mui-selected": {fontWeight: 700, color: "success.main"}}
                            }
                        }
                    }}
                    sx={{
                        height: 28,
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "text.primary",
                        backgroundColor: "action.hover",
                        borderRadius: 1,
                        "& fieldset": {borderColor: "divider"},
                        "&:hover fieldset": {borderColor: "text.secondary"},
                        "&.Mui-focused fieldset": {borderColor: "success.main"},
                        "& .MuiSelect-select": {py: 0, pl: 1.25, pr: "26px !important", display: "flex", alignItems: "center"},
                        "& .MuiSvgIcon-root": {fontSize: 18, right: 4, color: "text.secondary"}
                    }}
                >
                    {yearsList.map((year) => (
                        <MenuItem key={year} value={year}>{year}</MenuItem>
                    ))}
                </Select>
            </Box>

            <Grid container spacing={3} sx={{alignItems: "center"}}>
                <Grid size={{xs: 12, md: 8.5}}>
                    <Box sx={{display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 1.5}}>
                        <Box
                            sx={{
                                overflowX: "auto",
                                pb: 0.5,
                                "&::-webkit-scrollbar": {height: 4},
                                "&::-webkit-scrollbar-track": {backgroundColor: "transparent"},
                                "&::-webkit-scrollbar-thumb": {
                                    backgroundColor: "rgba(148, 163, 184, 0.3)",
                                    borderRadius: 99,
                                    "&:hover": {backgroundColor: "rgba(148, 163, 184, 0.6)"}
                                }
                            }}
                        >
                            <Box sx={{display: "inline-flex", alignItems: "flex-start", gap: 0.75}}>
                                <Box sx={{display: "flex", flexDirection: "column", gap: "3px", pr: 0.5}}>
                                    {DAY_LABELS.map((label, index) => (
                                        <Box key={index} sx={{height: 12, width: 18, display: "flex", alignItems: "center", justifyContent: "flex-end"}}>
                                            <Typography
                                                sx={{
                                                    fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace",
                                                    fontSize: "0.6875rem",
                                                    fontWeight: 600,
                                                    lineHeight: "12px",
                                                    color: "text.secondary",
                                                    userSelect: "none"
                                                }}
                                            >
                                                {label}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Box>

                                <Box sx={{display: "flex", gap: "3px"}}>
                                    {activeWeeks.map((week, weekIndex) => (
                                        <Box key={weekIndex} sx={{display: "flex", flexDirection: "column", gap: "3px"}}>
                                            {week.map((day, dayIndex) => {
                                                if (day.inYear === false) {
                                                    return <Box key={dayIndex} sx={{width: 12, height: 12, opacity: 0, pointerEvents: "none"}} />;
                                                }

                                                return (
                                                    <Tooltip
                                                        key={dayIndex}
                                                        title={tooltipFormatter(day.count, day.date)}
                                                        arrow
                                                        slotProps={{tooltip: {sx: {fontSize: "0.75rem", px: 1.25, py: 0.5, borderRadius: 1.5}}}}
                                                    >
                                                        <Box
                                                            sx={{
                                                                width: 12,
                                                                height: 12,
                                                                borderRadius: "2px",
                                                                backgroundColor: colors[day.level] || colors[0],
                                                                cursor: "pointer",
                                                                transition: "transform 0.15s ease",
                                                                "&:hover": {transform: "scale(1.3)", zIndex: 1}
                                                            }}
                                                        />
                                                    </Tooltip>
                                                );
                                            })}
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>

                        <Box sx={{display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.75}}>
                            <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.75rem"}}>
                                Ít hơn
                            </Typography>
                            {colors.map((color, index) => (
                                <Box key={index} sx={{width: 11, height: 11, borderRadius: "2px", backgroundColor: color}} />
                            ))}
                            <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.75rem"}}>
                                Nhiều hơn
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 3.5}}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.25,
                            pl: {md: 2},
                            borderLeft: {md: "1px solid"},
                            borderColor: {md: "divider"}
                        }}
                    >
                        <Box sx={{p: 1.25, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <CheckCircleOutlineOutlined sx={{color: "primary.main", fontSize: 22, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    {statLabel}
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800}}>
                                    {yearStats.totalSolvedYear} {unit}
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{p: 1.25, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <EventAvailableOutlined sx={{color: "success.main", fontSize: 22, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Số ngày có hoạt động
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800}}>
                                    {yearStats.activeDaysYear} ngày
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{p: 1.25, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Kỷ lục ngày cao nhất
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800}}>
                                    {yearStats.maxCountInDay} {unit}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};