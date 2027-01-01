import {Box, Stack, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {BarChartOutlined} from "@mui/icons-material";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {formatCompactDuration, formatPeriodLabel, formatSecondsDuration} from "../../playgroundSidebar.js";

export const MonthlyUsageChart = ({monthlyTrend = [], currentPeriodYm, quota}) => {
    const hasAnyUsage = monthlyTrend.some((item) => item.billedSec > 0 || item.sessionCount > 0);
    const maxBilled = monthlyTrend.reduce((acc, item) => Math.max(acc, item.billedSec || 0), 0);
    const totalLimit = quota && !quota.unlimited ? (quota.limitSec || 0) + (quota.bonusSec || 0) : 0;
    const scaleMax = Math.max(maxBilled, 300);

    return (
        <DashboardCard
            icon={<BarChartOutlined sx={{color: "primary.main", fontSize: 20}} />}
            title="Xu hướng sử dụng 6 tháng gần nhất"
            headerAction={
                totalLimit > 0 ? (
                    <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                        Hạn mức: {formatCompactDuration(totalLimit)} / tháng
                    </Typography>
                ) : null
            }
        >
            {!monthlyTrend.length || !hasAnyUsage ? (
                <CardEmptyState message="Chưa có dữ liệu sử dụng trong 6 tháng gần đây." />
            ) : (
                <Box sx={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", pt: 1}}>
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${monthlyTrend.length}, minmax(0, 1fr))`,
                            gap: {xs: 1, sm: 2},
                            alignItems: "end",
                            height: 188,
                            px: {xs: 0.5, sm: 1.5},
                            pt: 3,
                            pb: 1,
                            borderBottom: "1px solid",
                            borderColor: "divider"
                        }}
                    >
                        {monthlyTrend.map((item) => {
                            const isCurrent = item.periodYm === currentPeriodYm;
                            const ratio = item.billedSec > 0 ? Math.max(0.06, item.billedSec / scaleMax) : 0;
                            const barHeightPx = Math.round(ratio * 124);
                            const tooltipContent = (
                                <Stack spacing={0.25} sx={{p: 0.25}}>
                                    <Typography variant="caption" sx={{fontWeight: 700, color: "inherit"}}>
                                        Tháng {item.periodYm}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "inherit"}}>
                                        Thời lượng: {formatSecondsDuration(item.billedSec)}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "inherit"}}>
                                        Số phiên: {item.sessionCount} · Truy vấn: {item.queryCount}
                                    </Typography>
                                </Stack>
                            );

                            return (
                                <Tooltip key={item.periodYm} title={tooltipContent} arrow placement="top">
                                    <Stack
                                        spacing={0.75}
                                        sx={{
                                            alignItems: "center",
                                            justifyContent: "flex-end",
                                            height: "100%",
                                            cursor: "default"
                                        }}
                                    >
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                fontSize: "0.7rem",
                                                fontWeight: isCurrent ? 700 : 500,
                                                color: isCurrent ? "primary.main" : "text.secondary",
                                                fontVariantNumeric: "tabular-nums",
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            {item.billedSec > 0 ? formatCompactDuration(item.billedSec) : "0"}
                                        </Typography>

                                        <Box
                                            sx={(theme) => ({
                                                width: "100%",
                                                maxWidth: 44,
                                                height: item.billedSec > 0 ? `${barHeightPx}px` : "4px",
                                                borderRadius: "6px 6px 2px 2px",
                                                transition: "height 240ms ease, background-color 180ms ease",
                                                background: isCurrent
                                                    ? `linear-gradient(180deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`
                                                    : item.billedSec > 0
                                                        ? alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.42 : 0.28)
                                                        : theme.palette.action.disabledBackground,
                                                "&:hover": {
                                                    background: isCurrent
                                                        ? `linear-gradient(180deg, ${theme.palette.primary.light}, ${theme.palette.primary.dark})`
                                                        : alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.65 : 0.48)
                                                }
                                            })}
                                        />
                                    </Stack>
                                </Tooltip>
                            );
                        })}
                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${monthlyTrend.length}, minmax(0, 1fr))`,
                            gap: {xs: 1, sm: 2},
                            px: {xs: 0.5, sm: 1.5},
                            pt: 1
                        }}
                    >
                        {monthlyTrend.map((item) => {
                            const isCurrent = item.periodYm === currentPeriodYm;
                            return (
                                <Typography
                                    key={item.periodYm}
                                    variant="caption"
                                    align="center"
                                    sx={{
                                        fontWeight: isCurrent ? 700 : 500,
                                        color: isCurrent ? "primary.main" : "text.secondary",
                                        fontVariantNumeric: "tabular-nums"
                                    }}
                                >
                                    {formatPeriodLabel(item.periodYm)}
                                </Typography>
                            );
                        })}
                    </Box>
                </Box>
            )}
        </DashboardCard>
    );
};
