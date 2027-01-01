import {useEffect, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Alert, Box, Button, Chip, LinearProgress, Paper, Stack, Typography} from "@mui/material";
import {AllInclusiveOutlined, ArrowForward, ScheduleOutlined} from "@mui/icons-material";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {formatSecondsDuration} from "../../playgroundSidebar.js";

export const QuotaUsageCard = ({quota, session, compact = false}) => {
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

    if (compact) {
        return (
            <Paper
                variant="outlined"
                sx={{
                    px: 2,
                    py: 1.5,
                    mb: 3,
                    borderRadius: 1.5,
                    backgroundColor: "background.paper",
                    backgroundImage: "none"
                }}
            >
                <Stack spacing={1.25}>
                    <Stack
                        direction={{xs: "column", sm: "row"}}
                        spacing={1.5}
                        sx={{alignItems: {xs: "stretch", sm: "center"}, justifyContent: "space-between"}}
                    >
                        <Stack direction="row" spacing={1.25} sx={{alignItems: "center", minWidth: 0, flex: 1}}>
                            <ScheduleOutlined sx={{fontSize: 18, color: "primary.main", flexShrink: 0}} />
                            {quota.unlimited ? (
                                <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                    <Typography variant="body2" sx={{fontWeight: 600}}>
                                        Tháng {quota.periodYm}: {formatSecondsDuration(liveUsed)}
                                    </Typography>
                                    <Chip
                                        size="small"
                                        color="success"
                                        variant="outlined"
                                        icon={<AllInclusiveOutlined sx={{fontSize: 14}} />}
                                        label="Không giới hạn"
                                    />
                                </Stack>
                            ) : (
                                <Box sx={{minWidth: 0, flex: 1}}>
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        sx={{alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", mb: 0.5}}
                                    >
                                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                                            Hạn mức tháng {quota.periodYm}:{" "}
                                            <Box component="strong" sx={{color: "text.primary", fontVariantNumeric: "tabular-nums"}}>
                                                {formatSecondsDuration(liveUsed)}
                                            </Box>
                                            {" / "}
                                            {formatSecondsDuration(totalLimit)}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                fontWeight: 700,
                                                fontVariantNumeric: "tabular-nums",
                                                color: isExhausted ? "error.main" : isLow ? "warning.main" : "text.secondary"
                                            }}
                                        >
                                            Còn {formatSecondsDuration(liveRemaining)} ({100 - percent}%)
                                        </Typography>
                                    </Stack>
                                    <LinearProgress
                                        variant="determinate"
                                        value={percent}
                                        color={progressColor}
                                        sx={{height: 6, borderRadius: 3}}
                                    />
                                </Box>
                            )}
                        </Stack>

                        <Button
                            component={RouterLink}
                            to={PLAYGROUND_PATHS.USAGE}
                            size="small"
                            endIcon={<ArrowForward sx={{fontSize: 15}} />}
                            sx={{
                                flexShrink: 0,
                                alignSelf: {xs: "flex-end", sm: "center"},
                                textTransform: "none",
                                fontWeight: 600,
                                whiteSpace: "nowrap"
                            }}
                        >
                            Chi tiết sử dụng
                        </Button>
                    </Stack>

                    {isExhausted && isHardMode && (
                        <Alert severity="error" sx={{py: 0.25, borderRadius: 1}}>
                            Bạn đã dùng hết hạn mức tháng {quota.periodYm}. Hạn mức sẽ tự động làm mới vào {formatDateTime(quota.resetAt)}.
                        </Alert>
                    )}
                </Stack>
            </Paper>
        );
    }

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
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Stack spacing={1.5}>
                <Stack
                    direction={{xs: "column", sm: "row"}}
                    spacing={1}
                    sx={{alignItems: {xs: "flex-start", sm: "center"}, justifyContent: "space-between"}}
                >
                    <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                        <ScheduleOutlined sx={{fontSize: 20, color: "primary.main"}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Hạn mức sử dụng tháng {quota.periodYm}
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
                        ) : (
                            <Chip size="small" color="primary" variant="outlined" label="Giới hạn hàng tháng" />
                        )}
                        {isSessionReady && (
                            <Chip size="small" color="success" label="Phiên đang tính giờ" />
                        )}
                    </Stack>

                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Làm mới vào {formatDateTime(quota.resetAt)}
                    </Typography>
                </Stack>

                {quota.unlimited ? (
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Đã dùng tháng này:{" "}
                        <Box component="strong" sx={{color: "text.primary", fontVariantNumeric: "tabular-nums"}}>
                            {formatSecondsDuration(liveUsed)}
                        </Box>
                        . Tài khoản của bạn được miễn giới hạn thời lượng hàng tháng.
                    </Typography>
                ) : (
                    <>
                        <Box>
                            <LinearProgress
                                variant="determinate"
                                value={percent}
                                color={progressColor}
                                sx={{height: 8, borderRadius: 4}}
                            />
                            <Stack
                                direction="row"
                                sx={{justifyContent: "space-between", mt: 1, flexWrap: "wrap", gap: 1}}
                            >
                                <Typography variant="body2" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                                    Đã dùng:{" "}
                                    <Box component="strong" sx={{color: "text.primary"}}>
                                        {formatSecondsDuration(liveUsed)}
                                    </Box>
                                    {" / "}
                                    {formatSecondsDuration(totalLimit)} ({percent}%)
                                    {quota.bonusSec > 0 && (
                                        <Box component="span" sx={{color: "success.main", ml: 0.75}}>
                                            (+{formatSecondsDuration(quota.bonusSec)} thưởng)
                                        </Box>
                                    )}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 700,
                                        fontVariantNumeric: "tabular-nums",
                                        color: isExhausted ? "error.main" : isLow ? "warning.main" : "text.primary"
                                    }}
                                >
                                    Còn lại: {formatSecondsDuration(liveRemaining)}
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
