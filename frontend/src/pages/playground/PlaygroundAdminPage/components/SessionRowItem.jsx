import {useEffect, useState} from "react";
import {Avatar, Box, Button, LinearProgress, Stack, Typography} from "@mui/material";
import {PLAYGROUND_SESSION_STATUS} from "@constants/playgroundConstants.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {formatUnixDateTime} from "@utils/date/dateHelpers.js";

const SessionCountdown = ({row, offset}) => {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    if (!row.expiresAt) {
        return <Typography variant="body2" sx={{color: "text.secondary"}}>—</Typography>;
    }

    const left = Math.max(0, Math.ceil(row.expiresAt - now / 1000 - offset));
    const duration = Math.max(1, row.expiresAt - (row.createdAt || row.expiresAt - 3600));

    return (
        <Box sx={{minWidth: 100, fontVariantNumeric: "tabular-nums"}}>
            <Typography variant="body2" sx={{fontWeight: 500}}>
                {Math.floor(left / 60)} phút {String(left % 60).padStart(2, "0")}s
            </Typography>
            <LinearProgress
                variant="determinate"
                value={Math.min(100, (100 * left) / duration)}
                color={left < 300 ? "warning" : "primary"}
                sx={{mt: 0.75, height: 5, borderRadius: 2}}
            />
        </Box>
    );
};

export const SessionRowItem = ({
    row,
    engineName,
    offset,
    isOffline,
    onViewDetails,
    onExtend,
    onStop
}) => {
    const statusMeta = PLAYGROUND_SESSION_STATUS[row.status] || PLAYGROUND_SESSION_STATUS.PROVISIONING;

    return (
        <Stack
            direction="row"
            sx={{
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                p: 2,
                borderBottom: "1px solid",
                borderColor: "divider",
                "&:last-child": {borderBottom: 0}
            }}
        >
            <Avatar
                variant="rounded"
                sx={{
                    bgcolor: "action.hover",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1.5
                }}
            >
                <DatabaseEngineIcon engine={row.engine} label={engineName} size={22} />
            </Avatar>

            <Box sx={{flex: "1 1 180px", minWidth: 0, overflowWrap: "anywhere"}}>
                <Typography variant="subtitle2" sx={{fontWeight: 600}}>
                    {row.name}
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {row.userName || "Người dùng"} #{row.userId} · {engineName} · {row.dataset}
                </Typography>
            </Box>

            <StatusBadge size="small" status={statusMeta.badgeStatus}>
                {statusMeta.label}
            </StatusBadge>

            <Box sx={{minWidth: 145}}>
                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                    Tạo lúc
                </Typography>
                <Typography variant="body2">
                    {formatUnixDateTime(row.createdAt)}
                </Typography>
            </Box>

            <SessionCountdown row={row} offset={offset} />

            <Stack direction="row" spacing={0.75} sx={{flexWrap: "wrap"}}>
                <Button size="small" onClick={onViewDetails}>
                    Chi tiết
                </Button>
                <Button
                    size="small"
                    variant="outlined"
                    disabled={isOffline || !row.limits || row.status !== "READY"}
                    onClick={onExtend}
                >
                    +30 phút
                </Button>
                <Button
                    size="small"
                    color="error"
                    disabled={isOffline || row.status === "PROVISIONING"}
                    onClick={onStop}
                >
                    Dừng
                </Button>
            </Stack>
        </Stack>
    );
};
