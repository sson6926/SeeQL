import {useState} from "react";
import {Box, LinearProgress, Stack, ToggleButton, ToggleButtonGroup, Typography} from "@mui/material";
import {DnsOutlined} from "@mui/icons-material";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {formatSecondsDuration} from "../../playgroundSidebar.js";

const ENGINE_COLORS = {
    mysql: "primary",
    postgres: "secondary",
    postgresql: "secondary",
    sqlite: "info"
};

export const EngineUsageBreakdown = ({
    currentBreakdown = [],
    allTimeBreakdown = [],
    getEngineName
}) => {
    const [scope, setScope] = useState("month");
    const items = scope === "month" ? currentBreakdown : allTimeBreakdown;
    const totalBilled = items.reduce((acc, item) => acc + (item.billedSec || 0), 0);
    const totalSessions = items.reduce((acc, item) => acc + (item.sessionCount || 0), 0);

    return (
        <DashboardCard
            icon={<DnsOutlined sx={{color: "primary.main", fontSize: 20}} />}
            title="Phân bổ theo hệ quản trị"
            headerAction={
                <ToggleButtonGroup
                    size="small"
                    exclusive
                    value={scope}
                    onChange={(_, next) => {
                        if (next) setScope(next);
                    }}
                    sx={{
                        "& .MuiToggleButton-root": {
                            py: 0.25,
                            px: 1.25,
                            fontSize: "0.75rem",
                            textTransform: "none",
                            fontWeight: 600
                        }
                    }}
                >
                    <ToggleButton value="month">Tháng này</ToggleButton>
                    <ToggleButton value="all">Tất cả</ToggleButton>
                </ToggleButtonGroup>
            }
        >
            {items.length === 0 ? (
                <CardEmptyState
                    message={
                        scope === "month"
                            ? "Tháng này bạn chưa tạo phiên Playground nào."
                            : "Chưa có dữ liệu sử dụng theo hệ quản trị."
                    }
                />
            ) : (
                <Stack spacing={2} sx={{flex: 1, justifyContent: "center"}}>
                    {items.map((item) => {
                        const displayName = getEngineName(item.engineId);
                        const share = totalBilled > 0
                            ? Math.round((item.billedSec / totalBilled) * 100)
                            : (totalSessions > 0 ? Math.round((item.sessionCount / totalSessions) * 100) : 0);
                        const color = ENGINE_COLORS[item.engineId] || "primary";

                        return (
                            <Box key={item.engineId}>
                                <Stack
                                    direction="row"
                                    spacing={1}
                                    sx={{alignItems: "center", justifyContent: "space-between", mb: 0.75}}
                                >
                                    <Stack direction="row" spacing={1} sx={{alignItems: "center", minWidth: 0}}>
                                        <DatabaseEngineIcon engine={item.engineId} label={displayName} size={18} />
                                        <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                                            {displayName}
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="body2"
                                        sx={{fontWeight: 700, fontVariantNumeric: "tabular-nums", flexShrink: 0}}
                                    >
                                        {formatSecondsDuration(item.billedSec)}
                                        <Box component="span" sx={{color: "text.secondary", fontWeight: 500, ml: 0.75}}>
                                            ({share}%)
                                        </Box>
                                    </Typography>
                                </Stack>

                                <LinearProgress
                                    variant="determinate"
                                    value={share}
                                    color={color}
                                    sx={{height: 7, borderRadius: 4}}
                                />

                                <Stack direction="row" spacing={1.5} sx={{mt: 0.5}}>
                                    <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                                        {item.sessionCount.toLocaleString("vi-VN")} phiên
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>·</Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                                        {item.queryCount.toLocaleString("vi-VN")} truy vấn SQL
                                    </Typography>
                                </Stack>
                            </Box>
                        );
                    })}
                </Stack>
            )}
        </DashboardCard>
    );
};
