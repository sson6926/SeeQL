import {useMemo, useState} from "react";
import {Box, Grid, LinearProgress, ToggleButton, ToggleButtonGroup, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AccessTimeOutlined, QueryStatsOutlined} from "@mui/icons-material";

export const AdminTrafficAndSubmissionsCard = ({submissionTrends, peakHours = []}) => {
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
                        Hoạt động nộp bài và lưu lượng hệ thống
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
                <Grid size={{xs: 12, md: 7.5}}>
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 1,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between"
                        }}
                    >
                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 1, display: "block"}}>
                            TẦN SUẤT NỘP BÀI TOÀN HỆ THỐNG
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "flex-end",
                                justifyContent: "space-between",
                                gap: {xs: 0.5, sm: 2},
                                height: 180,
                                pt: 2,
                                pb: 1,
                                borderBottom: "1px solid",
                                borderColor: "divider"
                            }}
                        >
                            {activeData.map((item, index) => {
                                const heightPercent = Math.round((item.submissions / maxSubmissions) * 100);
                                const acceptedHeight = item.submissions > 0 ? Math.round((item.accepted / item.submissions) * 100) : 0;
                                const tooltipTitle = `${item.day ? `${item.day} (${item.date})` : `${item.label} (${item.period})`}: ${item.submissions} lượt (${item.accepted} đạt, ${item.errorCount} lỗi)`;

                                return (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            flex: 1,
                                            minWidth: 0,
                                            height: "100%",
                                            justifyContent: "flex-end",
                                            gap: 1
                                        }}
                                    >
                                        <Tooltip title={tooltipTitle} arrow slotProps={{tooltip: {sx: {fontSize: "0.75rem", px: 1.25, py: 0.5}}}}>
                                            <Box
                                                sx={(theme) => ({
                                                    width: "100%",
                                                    maxWidth: {xs: 26, sm: 38},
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

                        <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", mt: 1.5, flexWrap: "wrap", gap: 1}}>
                            <Box sx={{display: "flex", alignItems: "center", gap: 2}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                                    <Box sx={(theme) => ({width: 10, height: 10, borderRadius: "2px", backgroundColor: alpha(theme.palette.success.main, 0.85)})} />
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        Bài đạt
                                    </Typography>
                                </Box>
                                <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                                    <Box sx={(theme) => ({width: 10, height: 10, borderRadius: "2px", backgroundColor: alpha(theme.palette.error.main, 0.35)})} />
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        Lỗi nộp
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                Tổng: {summaryStats.total} lượt ({summaryStats.passRate}% đạt)
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 4.5}}>
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 1,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            gap: 1.5
                        }}
                    >
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <AccessTimeOutlined sx={{color: "warning.main", fontSize: 18}} />
                            <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700}}>
                                KHUNG GIỜ CAO ĐIỂM TRONG NGÀY
                            </Typography>
                        </Box>

                        <Box sx={{display: "flex", flexDirection: "column", gap: 1.25}}>
                            {peakHours.map((item, index) => (
                                <Box key={index}>
                                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.35}}>
                                        <Typography variant="caption" sx={{fontWeight: 700}}>
                                            {item.hour}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                            {item.submissions} lượt ({item.percentage}%)
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={item.percentage}
                                        sx={{
                                            height: 5,
                                            borderRadius: 2.5,
                                            backgroundColor: "action.hover",
                                            "& .MuiLinearProgress-bar": {
                                                borderRadius: 2.5,
                                                backgroundColor: item.percentage >= 80 ? "warning.main" : "primary.main"
                                            }
                                        }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};
