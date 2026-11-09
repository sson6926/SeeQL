import {useMemo, useState} from "react";
import {Box, Grid, ToggleButton, ToggleButtonGroup, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {CheckCircleOutlineOutlined, ErrorOutlineOutlined, QueryStatsOutlined, TrendingUpOutlined} from "@mui/icons-material";

export const TeacherSubmissionTrendCard = ({submissionTrends}) => {
    const [timeRange, setTimeRange] = useState("7days");

    const activeData = useMemo(() => {
        if (!submissionTrends) return [];
        return timeRange === "7days" ? submissionTrends.last7Days || [] : submissionTrends.last4Weeks || [];
    }, [submissionTrends, timeRange]);

    const maxSubmissions = useMemo(() => {
        if (!activeData.length) return 1;
        return Math.max(...activeData.map((item) => item.submissions), 1);
    }, [activeData]);

    const summaryStats = useMemo(() => {
        let total = 0;
        let totalAccepted = 0;
        activeData.forEach((item) => {
            total += item.submissions;
            totalAccepted += item.accepted;
        });
        const passRate = total > 0 ? Math.round((totalAccepted / total) * 100) : 0;
        return {total, totalAccepted, passRate};
    }, [activeData]);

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
                gap: 2.5
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <QueryStatsOutlined sx={{color: "primary.main", fontSize: 22}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Xu hướng nộp bài của học viên
                    </Typography>
                </Box>

                <ToggleButtonGroup
                    value={timeRange}
                    exclusive
                    onChange={(e, val) => val && setTimeRange(val)}
                    size="small"
                    aria-label="Chọn khoảng thời gian"
                    sx={{
                        backgroundColor: "action.hover",
                        borderRadius: 1,
                        p: 0.25,
                        "& .MuiToggleButtonGroup-grouped": {
                            border: 0,
                            borderRadius: "4px !important",
                            px: 1.25,
                            py: 0.35,
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            textTransform: "none",
                            color: "text.secondary",
                            "&.Mui-selected": {
                                backgroundColor: "background.paper",
                                color: "primary.main",
                                boxShadow: "0 1px 2px rgba(0,0,0,0.1)"
                            }
                        }
                    }}
                >
                    <ToggleButton value="7days">7 ngày gần nhất</ToggleButton>
                    <ToggleButton value="4weeks">4 tuần gần nhất</ToggleButton>
                </ToggleButtonGroup>
            </Box>

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, md: 8.5}}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            gap: {xs: 1, sm: 2},
                            height: 200,
                            pt: 3,
                            pb: 1,
                            px: {xs: 0.5, sm: 2},
                            borderBottom: "1px solid",
                            borderColor: "divider"
                        }}
                    >
                        {activeData.map((item, index) => {
                            const heightPercent = Math.round((item.submissions / maxSubmissions) * 100);
                            const acceptedHeight = item.submissions > 0 ? Math.round((item.accepted / item.submissions) * 100) : 0;

                            const tooltipTitle = `${item.day ? `${item.day} (${item.date})` : `${item.label} (${item.period})`}: ${item.submissions} lượt nộp (${item.accepted} đạt, ${item.errorCount} lỗi)`;

                            return (
                                <Box
                                    key={index}
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        flex: 1,
                                        height: "100%",
                                        justifyContent: "flex-end",
                                        gap: 1
                                    }}
                                >
                                    <Tooltip title={tooltipTitle} arrow slotProps={{tooltip: {sx: {fontSize: "0.75rem", px: 1.25, py: 0.5}}}}>
                                        <Box
                                            sx={(theme) => ({
                                                width: "100%",
                                                maxWidth: 42,
                                                height: `${Math.max(heightPercent, 8)}%`,
                                                backgroundColor: alpha(theme.palette.error.main, 0.2),
                                                borderRadius: "4px 4px 0 0",
                                                position: "relative",
                                                cursor: "pointer",
                                                overflow: "hidden",
                                                transition: "all 0.2s ease",
                                                "&:hover": {
                                                    opacity: 0.85,
                                                    transform: "translateY(-2px)"
                                                }
                                            })}
                                        >
                                            <Box
                                                sx={(theme) => ({
                                                    position: "absolute",
                                                    bottom: 0,
                                                    left: 0,
                                                    right: 0,
                                                    height: `${acceptedHeight}%`,
                                                    backgroundColor: alpha(theme.palette.success.main, 0.85),
                                                    borderRadius: acceptedHeight >= 95 ? "4px 4px 0 0" : 0
                                                })}
                                            />
                                        </Box>
                                    </Tooltip>

                                    <Box sx={{textAlign: "center"}}>
                                        <Typography variant="caption" sx={{fontWeight: 700, fontSize: "0.75rem", display: "block"}}>
                                            {item.day || item.label}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.6875rem", display: {xs: "none", sm: "block"}}}>
                                            {item.date || item.period}
                                        </Typography>
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>

                    <Box sx={{display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 2, mt: 1.5}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                            <Box sx={(theme) => ({width: 10, height: 10, borderRadius: "2px", backgroundColor: alpha(theme.palette.success.main, 0.85)})} />
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Bài nộp đạt (Accepted)
                            </Typography>
                        </Box>
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                            <Box sx={(theme) => ({width: 10, height: 10, borderRadius: "2px", backgroundColor: alpha(theme.palette.error.main, 0.35)})} />
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Lỗi nộp bài
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 3.5}}>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.5,
                            justifyContent: "center",
                            height: "100%",
                            pl: {md: 2},
                            borderLeft: {md: "1px solid"},
                            borderColor: {md: "divider"}
                        }}
                    >
                        <Box sx={{p: 1.5, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <TrendingUpOutlined sx={{color: "primary.main", fontSize: 24, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Tổng lượt nộp giai đoạn này
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, fontSize: "1rem"}}>
                                    {summaryStats.total} lượt nộp
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{p: 1.5, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <CheckCircleOutlineOutlined sx={{color: "success.main", fontSize: 24, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Lượt nộp đạt tiêu chuẩn
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, fontSize: "1rem", color: "success.main"}}>
                                    {summaryStats.totalAccepted} lượt ({summaryStats.passRate}%)
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{p: 1.5, borderRadius: 1, backgroundColor: "action.hover", display: "flex", alignItems: "center", gap: 1.5}}>
                            <ErrorOutlineOutlined sx={{color: "error.main", fontSize: 24, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Lượt nộp cần sửa lại
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, fontSize: "1rem", color: "error.main"}}>
                                    {summaryStats.total - summaryStats.totalAccepted} lượt ({100 - summaryStats.passRate}%)
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};
