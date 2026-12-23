import {useState} from "react";
import {Box, Grid, ToggleButton, ToggleButtonGroup, Typography} from "@mui/material";
import {CancelOutlined, CheckCircleOutlineOutlined, QueryStatsOutlined, TrendingUpOutlined} from "@mui/icons-material";
import {DASHBOARD_MESSAGES, TREND_CHART_HEIGHT, TREND_RANGES} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {StackedBarChart} from "@ui/chart/StackedBarChart.jsx";
import {buildTrendChartItems, summarizeTrend} from "@utils/dashboard/dashboardHelpers.js";

const LEGEND_ITEMS = [
    {label: "Bài đạt", color: "success.main", opacity: 1},
    {label: "Chưa đạt", color: "error.main", opacity: 0.35}
];

export const SubmissionTrendCard = ({title, submissionTrends}) => {
    const [rangeValue, setRangeValue] = useState(TREND_RANGES[0].value);
    const range = TREND_RANGES.find((item) => item.value === rangeValue);
    const activeData = submissionTrends?.[range.value] || [];
    const summary = summarizeTrend(activeData);

    const rangeToggle = (
        <ToggleButtonGroup
            value={rangeValue}
            exclusive
            onChange={(event, value) => value && setRangeValue(value)}
            size="small"
            aria-label="Chọn khoảng thời gian"
            sx={{
                backgroundColor: "action.hover",
                borderRadius: 1,
                p: 0.25,
                "& .MuiToggleButtonGroup-grouped": {
                    border: 0,
                    borderRadius: 1,
                    px: 1.25,
                    py: 0.35,
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    textTransform: "none",
                    color: "text.secondary",
                    "&.Mui-selected": {backgroundColor: "background.paper", color: "primary.main", boxShadow: 1}
                }
            }}
        >
            {TREND_RANGES.map((item) => (
                <ToggleButton key={item.value} value={item.value}>{item.label}</ToggleButton>
            ))}
        </ToggleButtonGroup>
    );

    return (
        <DashboardCard
            icon={<QueryStatsOutlined sx={{color: "primary.main", fontSize: 22}} />}
            title={title}
            headerAction={submissionTrends && rangeToggle}
        >
            {!submissionTrends && <CardEmptyState isError />}
            {submissionTrends && summary.total === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_SUBMISSIONS} />}
            {summary.total > 0 && (
                <Grid container spacing={2.5} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 8.5}}>
                        <StackedBarChart items={buildTrendChartItems(activeData, range)} height={TREND_CHART_HEIGHT} />
                        <Box sx={{display: "flex", justifyContent: "flex-end", gap: 2, mt: 1.5}}>
                            {LEGEND_ITEMS.map((item) => (
                                <Typography key={item.label} variant="caption" sx={{display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary"}}>
                                    <Box component="span" sx={{width: 10, height: 10, borderRadius: 0.5, backgroundColor: item.color, opacity: item.opacity}} />
                                    {item.label}
                                </Typography>
                            ))}
                        </Box>
                    </Grid>
                    <Grid size={{xs: 12, md: 3.5}} sx={{display: "flex", flexDirection: {xs: "column", sm: "row", md: "column"}, gap: 1.25}}>
                        <StatTile
                            icon={<TrendingUpOutlined sx={{color: "primary.main", fontSize: 22}} />}
                            label="Tổng lượt nộp"
                            value={`${summary.total} lượt`}
                        />
                        <StatTile
                            icon={<CheckCircleOutlineOutlined sx={{color: "success.main", fontSize: 22}} />}
                            label="Lượt nộp đạt"
                            value={`${summary.accepted} lượt (${summary.passRate}%)`}
                            valueColor="success.main"
                        />
                        <StatTile
                            icon={<CancelOutlined sx={{color: "error.main", fontSize: 22}} />}
                            label="Lượt nộp lỗi"
                            value={`${summary.errors} lượt`}
                            valueColor="error.main"
                        />
                    </Grid>
                </Grid>
            )}
        </DashboardCard>
    );
};