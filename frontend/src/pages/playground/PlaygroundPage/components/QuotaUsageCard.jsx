import {useEffect, useState} from "react";
import {Alert, Box, Chip, LinearProgress, Paper, Stack, Typography} from "@mui/material";
import {AllInclusiveOutlined, ScheduleOutlined} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const formatDuration = (seconds) => {
    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    if (hours > 0 && minutes > 0) return `${hours} giờ ${minutes} phút`;
    if (hours > 0) return `${hours} giờ`;
    if (minutes > 0) return `${minutes} phút`;
    return `${safe} giây`;
};

export const QuotaUsageCard = ({quota, session}) => {
    const isSessionReady = Boolean(session && session.status === "READY");
    const anchorKey = `${quota?.usedSec ?? 0}:${session?.id ?? ""}:${session?.status ?? ""}`;
    const [tick, setTick] = useState({key: anchorKey, elapsed: 0});

    useEffect(() => {
        if (!isSessionReady) return undefined;
        const timer = setInterval(() => {
            setTick((prev) => (
                prev.key === anchorKey
                    ? {key: anchorKey, elapsed: prev.elapsed + 30}
                    : {key: anchorKey, elapsed: 30}
            ));
        }, 30000);
        return () => clearInterval(timer);
    }, [anchorKey, isSessionReady]);

    const elapsedSinceFetch = tick.key === anchorKey ? tick.elapsed : 0;

    if (!quota || !quota.enabled) {
        return null;
    }

    const totalLimit = (quota.limitSec || 0) + (quota.bonusSec || 0);
    const liveUsed = (quota.usedSec || 0) + (session?.status === "READY" ? elapsedSinceFetch : 0);
    const liveRemaining = quota.unlimited ? null : Math.max(0, totalLimit - liveUsed);
    const percent = totalLimit > 0 ? Math.min(100, Math.round((liveUsed / totalLimit) * 100)) : 0;
    const isHardMode = quota.enforcementMode === "hard";
    const isExhausted = Boolean(!quota.unlimited && liveRemaining !== null && liveRemaining < (quota.minSessionSec || 300));
    const isLow = Boolean(!quota.unlimited && !isExhausted && liveRemaining !== null && liveRemaining <= 3600);
    const progressColor = isExhausted ? "error" : isLow ? "warning" : "primary";

    const autoStopParts = [];
    if (quota.idleTimeoutSec > 0) {
        autoStopParts.push(`${Math.round(quota.idleTimeoutSec / 60)} phút không thao tác`);
    }
    if (quota.disconnectGraceSec > 0) {
        autoStopParts.push(`${Math.round(quota.disconnectGraceSec / 60)} phút sau khi đóng tab`);
    }

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                mb: 3,
                borderRadius: 1.5,
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Stack spacing={1.25}>
                <Stack
                    direction={{xs: "column", sm: "row"}}
                    spacing={1}
                    sx={{alignItems: {xs: "flex-start", sm: "center"}, justifyContent: "space-between"}}
                >
                    <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                        <ScheduleOutlined sx={{fontSize: 18, color: "primary.main"}} />
                        <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                            Thời gian sử dụng tháng {quota.periodYm}
                        </Typography>
                        {quota.unlimited ? (
                            <Chip
                                size="small"
                                color="success"
                                variant="outlined"
                                icon={<AllInclusiveOutlined sx={{fontSize: 15}} />}
                                label="Không giới hạn"
                            />
                        ) : !isHardMode ? (
                            <Chip size="small" variant="outlined" label="Chế độ theo dõi" />
                        ) : null}
                    </Stack>

                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Làm mới vào {formatDateTime(quota.resetAt)}
                    </Typography>
                </Stack>

                {quota.unlimited ? (
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Đã dùng tháng này: <strong>{formatDuration(liveUsed)}</strong>. Tài khoản của bạn không bị giới hạn thời lượng tháng.
                    </Typography>
                ) : (
                    <>
                        <Box>
                            <LinearProgress
                                variant="determinate"
                                value={percent}
                                color={progressColor}
                                sx={{height: 7, borderRadius: 4}}
                            />
                            <Stack
                                direction="row"
                                sx={{justifyContent: "space-between", mt: 0.75, flexWrap: "wrap", gap: 1}}
                            >
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    Đã dùng: <strong>{formatDuration(liveUsed)}</strong> / {formatDuration(totalLimit)} ({percent}%)
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: isExhausted ? "error.main" : isLow ? "warning.main" : "text.primary"
                                    }}
                                >
                                    Còn lại: {formatDuration(liveRemaining)}
                                </Typography>
                            </Stack>
                        </Box>

                        {isExhausted && isHardMode && (
                            <Alert severity="error" sx={{py: 0.25, borderRadius: 1}}>
                                Bạn đã dùng hết hạn mức tháng {quota.periodYm}. Hạn mức sẽ tự động làm mới vào {formatDateTime(quota.resetAt)}.
                            </Alert>
                        )}
                    </>
                )}

                {autoStopParts.length > 0 && (
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Để tiết kiệm thời gian tháng, phiên sẽ tự dừng sau {autoStopParts.join(" hoặc ")}. Hãy xóa phiên khi học xong.
                    </Typography>
                )}
            </Stack>
        </Paper>
    );
};
