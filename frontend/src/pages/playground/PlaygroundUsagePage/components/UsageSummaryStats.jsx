import {Box, Grid, Paper, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    InsightsOutlined,
    ScheduleOutlined,
    StorageOutlined,
    TerminalOutlined
} from "@mui/icons-material";
import {formatCompactDuration} from "../../playgroundSidebar.js";

export const UsageSummaryStats = ({currentMonth, allTime}) => {
    const cur = currentMonth || {sessionCount: 0, queryCount: 0, billedSec: 0, avgSessionSec: 0};
    const all = allTime || {sessionCount: 0, queryCount: 0, billedSec: 0, avgSessionSec: 0};

    const stats = [
        {
            icon: ScheduleOutlined,
            label: "Thời lượng tháng này",
            value: formatCompactDuration(cur.billedSec),
            subtext: `Tổng cộng: ${formatCompactDuration(all.billedSec)}`,
            paletteKey: "primary"
        },
        {
            icon: StorageOutlined,
            label: "Phiên tháng này",
            value: cur.sessionCount.toLocaleString("vi-VN"),
            subtext: `Tổng cộng: ${all.sessionCount.toLocaleString("vi-VN")} phiên`,
            paletteKey: "info"
        },
        {
            icon: TerminalOutlined,
            label: "Truy vấn SQL tháng này",
            value: cur.queryCount.toLocaleString("vi-VN"),
            subtext: `Tổng cộng: ${all.queryCount.toLocaleString("vi-VN")} truy vấn`,
            paletteKey: "success"
        },
        {
            icon: InsightsOutlined,
            label: "Trung bình / phiên",
            value: formatCompactDuration(cur.avgSessionSec),
            subtext: `Toàn thời gian: ${formatCompactDuration(all.avgSessionSec)}`,
            paletteKey: "warning"
        }
    ];

    return (
        <Grid container spacing={2}>
            {stats.map(({icon: Icon, label, value, subtext, paletteKey}) => (
                <Grid key={label} size={{xs: 6, md: 3}}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            borderRadius: 1.5,
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            height: "100%"
                        }}
                    >
                        <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                            <Box
                                sx={(theme) => {
                                    const tone = theme.palette[paletteKey]?.main || theme.palette.primary.main;
                                    return {
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1.5,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        color: tone,
                                        backgroundColor: alpha(tone, theme.palette.mode === "dark" ? 0.16 : 0.1)
                                    };
                                }}
                            >
                                <Icon sx={{fontSize: 20}} />
                            </Box>

                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}} noWrap>
                                    {label}
                                </Typography>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        mt: 0.25,
                                        fontWeight: 700,
                                        lineHeight: 1.2,
                                        fontVariantNumeric: "tabular-nums"
                                    }}
                                    noWrap
                                >
                                    {value}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}} noWrap>
                                    {subtext}
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};
