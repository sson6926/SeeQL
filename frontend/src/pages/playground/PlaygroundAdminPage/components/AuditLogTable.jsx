import {
    Box,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {PLAYGROUND_ADMIN_ACTIONS} from "@constants/playgroundConstants.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const ACTION_PALETTE = {
    stop: "error",
    extend: "primary",
    settings: "info",
    details: "primary",
    dataset_create: "success",
    dataset_update: "info",
    dataset_delete: "error",
    dataset_reset: "warning"
};

const formatLimitsText = (limits) => {
    if (!limits) return "—";
    return `${limits.ttl} phút · ${limits.capacity} phiên · ${limits.cpu}% CPU · ${limits.memory} MiB`;
};

const shortId = (sid) => (sid && sid.length > 10 ? `${sid.slice(0, 8)}…` : sid);

export const AuditLogTable = ({audit, getEngineName}) => (
    <TableContainer>
        <Table size="small" sx={{minWidth: 640}}>
            <TableHead>
                <TableRow sx={{backgroundColor: "action.hover"}}>
                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pl: 2.5}}>
                        Hành động
                    </TableCell>
                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                        Đối tượng / Chi tiết
                    </TableCell>
                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                        Người thực hiện
                    </TableCell>
                    <TableCell
                        align="right"
                        sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pr: 2.5}}
                    >
                        Thời gian
                    </TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {audit.map((entry, idx) => {
                    const paletteKey = ACTION_PALETTE[entry.action] || "primary";
                    const actionLabel = PLAYGROUND_ADMIN_ACTIONS[entry.action] || entry.action;

                    return (
                        <TableRow
                            key={`${entry.createdAt}-${idx}`}
                            hover
                            sx={{"&:last-child td": {borderBottom: 0}}}
                        >
                            <TableCell sx={{py: 1.5, pl: 2.5, whiteSpace: "nowrap", width: 160}}>
                                <Box
                                    component="span"
                                    sx={(theme) => {
                                        const tone = theme.palette[paletteKey]?.main || theme.palette.primary.main;
                                        return {
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 0.75,
                                            px: 1.1,
                                            py: 0.35,
                                            borderRadius: 1,
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                            color: tone,
                                            backgroundColor: alpha(tone, theme.palette.mode === "dark" ? 0.16 : 0.1)
                                        };
                                    }}
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            width: 6,
                                            height: 6,
                                            borderRadius: "50%",
                                            backgroundColor: "currentColor",
                                            flexShrink: 0
                                        }}
                                    />
                                    {actionLabel}
                                </Box>
                            </TableCell>

                            <TableCell sx={{py: 1.5}}>
                                {entry.sid ? (
                                    <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                        <Typography variant="body2" sx={{fontWeight: 600}}>
                                            {entry.name || "Phiên Playground"}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            User #{entry.userId}
                                        </Typography>
                                        {entry.engine && (
                                            <Box
                                                component="span"
                                                sx={{
                                                    px: 0.85,
                                                    py: 0.15,
                                                    borderRadius: 1,
                                                    fontSize: "0.72rem",
                                                    fontWeight: 500,
                                                    color: "text.secondary",
                                                    border: "1px solid",
                                                    borderColor: "divider",
                                                    backgroundColor: "action.hover"
                                                }}
                                            >
                                                {getEngineName(entry.engine)}
                                            </Box>
                                        )}
                                        <Tooltip title={`Mã phiên: ${entry.sid}`}>
                                            <Typography
                                                component="code"
                                                variant="caption"
                                                sx={{
                                                    fontFamily: '"JetBrains Mono", monospace',
                                                    fontSize: "0.72rem",
                                                    color: "text.secondary",
                                                    backgroundColor: "action.hover",
                                                    px: 0.75,
                                                    py: 0.15,
                                                    borderRadius: 0.75
                                                }}
                                            >
                                                {shortId(entry.sid)}
                                            </Typography>
                                        </Tooltip>
                                    </Stack>
                                ) : entry.action === "dataset_reset" ? (
                                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                                        Khôi phục bộ dữ liệu mẫu mặc định
                                    </Typography>
                                ) : entry.datasetKey ? (
                                    <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                        <Typography variant="body2" sx={{fontWeight: 600}}>
                                            {entry.name || entry.datasetKey}
                                        </Typography>
                                        <Typography
                                            component="code"
                                            variant="caption"
                                            sx={{
                                                fontFamily: '"JetBrains Mono", monospace',
                                                fontSize: "0.72rem",
                                                color: "text.secondary",
                                                backgroundColor: "action.hover",
                                                px: 0.75,
                                                py: 0.15,
                                                borderRadius: 0.75
                                            }}
                                        >
                                            {entry.datasetKey}
                                        </Typography>
                                        {typeof entry.enabled === "boolean" && (
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                {entry.enabled ? "Đã bật" : "Đã tắt"}
                                            </Typography>
                                        )}
                                        {entry.engine && (
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                · {getEngineName(entry.engine)}
                                            </Typography>
                                        )}
                                    </Stack>
                                ) : (
                                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                                        {entry.engine ? `${getEngineName(entry.engine)} · ` : ""}
                                        {formatLimitsText(entry.limits)}
                                    </Typography>
                                )}
                            </TableCell>

                            <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                <Typography variant="body2" component="span" sx={{fontWeight: 500}}>
                                    {entry.actor}
                                </Typography>
                                {entry.actorId != null && (
                                    <Typography variant="caption" component="span" sx={{color: "text.secondary", ml: 0.5}}>
                                        #{entry.actorId}
                                    </Typography>
                                )}
                            </TableCell>

                            <TableCell
                                align="right"
                                sx={{
                                    py: 1.5,
                                    pr: 2.5,
                                    whiteSpace: "nowrap",
                                    color: "text.secondary",
                                    fontVariantNumeric: "tabular-nums",
                                    fontSize: "0.8125rem"
                                }}
                            >
                                {formatDateTime(entry.createdAt)}
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    </TableContainer>
);
