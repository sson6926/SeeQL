import {
    Box,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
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
    quota_policy: "warning",
    details: "primary",
    dataset_create: "success",
    dataset_update: "info",
    dataset_delete: "error",
    dataset_reset: "warning"
};

const formatQuotaPolicyText = (cfg) => {
    if (!cfg) return "—";
    const statusText = cfg.enabled === false ? "Tắt" : (cfg.enforcementMode === "hard" ? "Giới hạn (Hard)" : "Theo dõi (Soft)");
    const hours = Math.round(((cfg.defaultMonthlyLimitSec || 0) / 3600) * 10) / 10;
    const idleMin = Math.round((cfg.idleTimeoutSec || 0) / 60);
    const discMin = Math.round((cfg.disconnectGraceSec || 0) / 60);
    return `${statusText} · ${hours}h/tháng · Idle ${idleMin}p · Disconnect ${discMin}p`;
};

const formatSettingsText = (cfg) => {
    if (!cfg) return "—";
    const statusText = cfg.acceptingSessions === false ? " · Tạm ngưng" : "";
    return `${cfg.ttl}p · ${cfg.capacity} phiên · ${cfg.cpu}% CPU · ${cfg.memory} MiB${statusText}`;
};

const shortId = (value) => (value && value.length > 10 ? `${value.slice(0, 8)}…` : value);

export const AuditLogTable = ({
    audit,
    total,
    page,
    size,
    onPageChange,
    getEngineName
}) => (
    <>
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
                    {audit.map((entry) => {
                        const paletteKey = ACTION_PALETTE[entry.action] || "primary";
                        const actionLabel = PLAYGROUND_ADMIN_ACTIONS[entry.action] || entry.action;
                        const details = entry.details || {};
                        const afterSettings = details.after || details.limits;

                        return (
                            <TableRow
                                key={entry.id}
                                hover
                                sx={{"&:last-child td": {borderBottom: 0}}}
                            >
                                <TableCell sx={{py: 1.5, pl: 2.5, whiteSpace: "nowrap", width: 170}}>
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
                                    {entry.targetType === "session" ? (
                                        <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                                {details.name || "Phiên Playground"}
                                            </Typography>
                                            {entry.targetUserId != null && (
                                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                    User #{entry.targetUserId}
                                                </Typography>
                                            )}
                                            {entry.engineId && (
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
                                                    {getEngineName(entry.engineId)}
                                                </Box>
                                            )}
                                            {entry.targetId && (
                                                <Tooltip title={`Mã phiên: ${entry.targetId}`}>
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
                                                        {shortId(entry.targetId)}
                                                    </Typography>
                                                </Tooltip>
                                            )}
                                        </Stack>
                                    ) : entry.action === "dataset_reset" ? (
                                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                                            Khôi phục bộ dữ liệu mẫu mặc định
                                        </Typography>
                                    ) : entry.targetType === "dataset" ? (
                                        <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                                {details.name || entry.targetId}
                                            </Typography>
                                            {entry.targetId && (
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
                                                    {entry.targetId}
                                                </Typography>
                                            )}
                                            {typeof details.enabled === "boolean" && (
                                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                    {details.enabled ? "Đã bật" : "Đã tắt"}
                                                </Typography>
                                            )}
                                            {entry.engineId && (
                                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                    · {getEngineName(entry.engineId)}
                                                </Typography>
                                            )}
                                        </Stack>
                                    ) : entry.targetType === "quota" ? (
                                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                                            {formatQuotaPolicyText(afterSettings)}
                                        </Typography>
                                    ) : (
                                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                                            {entry.engineId ? `${getEngineName(entry.engineId)} · ` : ""}
                                            {formatSettingsText(afterSettings)}
                                        </Typography>
                                    )}
                                </TableCell>

                                <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                    <Typography variant="body2" component="span" sx={{fontWeight: 500}}>
                                        {entry.actorName || (entry.actorType === "SYSTEM" ? "Hệ thống" : "Quản trị viên")}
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

        {total > size && (
            <TablePagination
                component="div"
                count={total}
                page={Math.max(0, page - 1)}
                rowsPerPage={size}
                rowsPerPageOptions={[size]}
                onPageChange={(_, nextPage) => onPageChange(nextPage + 1)}
                labelDisplayedRows={({from, to, count}) => `${from}–${to} / ${count}`}
                sx={{borderTop: "1px solid", borderColor: "divider"}}
            />
        )}
    </>
);
