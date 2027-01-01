import {useEffect, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    MenuItem,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TextField,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {ArrowForward, HistoryOutlined} from "@mui/icons-material";
import {
    PLAYGROUND_END_REASONS,
    PLAYGROUND_SESSION_STATUS
} from "@constants/playgroundConstants.js";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {formatSecondsDuration} from "../../playgroundSidebar.js";

const computeRowDurationSec = (row, nowMs) => {
    if (row.billedSec != null) return row.billedSec;
    if (!row.readyAt) return 0;
    const readyMs = Date.parse(row.readyAt);
    if (Number.isNaN(readyMs)) return 0;
    const endMs = row.endedAt ? Date.parse(row.endedAt) : nowMs;
    const expiresMs = row.expiresAt ? Date.parse(row.expiresAt) : null;
    const effectiveEndMs = expiresMs && !Number.isNaN(expiresMs) ? Math.min(endMs, expiresMs) : endMs;
    return Math.max(0, Math.floor((effectiveEndMs - readyMs) / 1000));
};

export const UsageSessionHistoryTable = ({
    items = [],
    total = 0,
    page = 1,
    pageSize = 10,
    onPageChange,
    engines = [],
    engineFilter,
    statusFilter,
    onEngineFilterChange,
    onStatusFilterChange,
    isPending,
    isError,
    getEngineName,
    getDatasetName,
    activeSessionId
}) => {
    const hasRunningRow = items.some((row) => row.status === "READY" && row.billedSec == null);
    const [nowMs, setNowMs] = useState(() => Date.now());

    useEffect(() => {
        if (!hasRunningRow) return undefined;
        const timer = setInterval(() => setNowMs(Date.now()), 30000);
        return () => clearInterval(timer);
    }, [hasRunningRow]);

    return (
        <Paper
            variant="outlined"
            sx={{
                borderRadius: 1.5,
                overflow: "hidden",
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Stack
                direction={{xs: "column", sm: "row"}}
                spacing={1.5}
                sx={{
                    px: 2.5,
                    py: 2,
                    alignItems: {xs: "stretch", sm: "center"},
                    justifyContent: "space-between",
                    borderBottom: "1px solid",
                    borderColor: "divider"
                }}
            >
                <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                    <HistoryOutlined sx={{color: "primary.main", fontSize: 20}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Lịch sử phiên Playground
                    </Typography>
                    <Chip
                        size="small"
                        label={total.toLocaleString("vi-VN")}
                        sx={{height: 22, fontSize: "0.75rem", fontWeight: 600}}
                    />
                </Stack>

                <Stack direction="row" spacing={1.25} sx={{flexWrap: "wrap"}}>
                    <TextField
                        select
                        size="small"
                        label="Hệ quản trị"
                        value={engineFilter}
                        onChange={(e) => onEngineFilterChange(e.target.value)}
                        sx={{minWidth: 150}}
                    >
                        <MenuItem value="">Tất cả</MenuItem>
                        {engines.map((eng) => (
                            <MenuItem key={eng.id} value={eng.id}>
                                {eng.displayName}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        size="small"
                        label="Trạng thái"
                        value={statusFilter}
                        onChange={(e) => onStatusFilterChange(e.target.value)}
                        sx={{minWidth: 145}}
                    >
                        <MenuItem value="">Tất cả</MenuItem>
                        <MenuItem value="READY">Đang chạy</MenuItem>
                        <MenuItem value="ENDED">Đã kết thúc</MenuItem>
                        <MenuItem value="FAILED">Lỗi</MenuItem>
                    </TextField>
                </Stack>
            </Stack>

            {isPending && items.length === 0 ? (
                <Box sx={{py: 6, display: "flex", justifyContent: "center"}}>
                    <CircularProgress size={28} />
                </Box>
            ) : isError ? (
                <CardEmptyState isError />
            ) : items.length === 0 ? (
                <CardEmptyState
                    message={
                        engineFilter || statusFilter
                            ? "Không có phiên Playground nào khớp với bộ lọc hiện tại."
                            : "Bạn chưa có lịch sử phiên Playground nào."
                    }
                />
            ) : (
                <>
                    <TableContainer>
                        <Table size="small" sx={{minWidth: 720}}>
                            <TableHead>
                                <TableRow sx={{backgroundColor: "action.hover"}}>
                                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pl: 2.5}}>
                                        Phiên / Dữ liệu mẫu
                                    </TableCell>
                                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                        Hệ quản trị
                                    </TableCell>
                                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                        Thời lượng
                                    </TableCell>
                                    <TableCell align="right" sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                        Truy vấn
                                    </TableCell>
                                    <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                        Trạng thái
                                    </TableCell>
                                    <TableCell align="right" sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pr: 2.5}}>
                                        Thời gian tạo
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {items.map((row) => {
                                    const statusMeta = PLAYGROUND_SESSION_STATUS[row.status] || PLAYGROUND_SESSION_STATUS.ENDED;
                                    const reasonMeta = row.endReason ? PLAYGROUND_END_REASONS[row.endReason] : null;
                                    const engineName = getEngineName(row.engineId);
                                    const datasetName = getDatasetName(row.datasetKey);
                                    const durationSec = computeRowDurationSec(row, nowMs);
                                    const isActive = row.status === "READY" && row.id === activeSessionId;

                                    return (
                                        <TableRow
                                            key={row.id}
                                            hover
                                            sx={{"&:last-child td": {borderBottom: 0}}}
                                        >
                                            <TableCell sx={{py: 1.5, pl: 2.5}}>
                                                <Stack spacing={0.25}>
                                                    <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                                                        <Typography variant="body2" sx={{fontWeight: 600}}>
                                                            {row.sessionName}
                                                        </Typography>
                                                        {isActive && (
                                                            <Button
                                                                component={RouterLink}
                                                                to={PLAYGROUND_PATHS.DETAIL(row.id)}
                                                                size="small"
                                                                endIcon={<ArrowForward sx={{fontSize: 13}} />}
                                                                sx={{
                                                                    py: 0,
                                                                    px: 0.75,
                                                                    minWidth: "auto",
                                                                    fontSize: "0.72rem",
                                                                    textTransform: "none",
                                                                    fontWeight: 600
                                                                }}
                                                            >
                                                                Mở
                                                            </Button>
                                                        )}
                                                    </Stack>
                                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                        {datasetName}
                                                        {row.extendedCount > 0 ? ` · Gia hạn ${row.extendedCount} lần` : ""}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>

                                            <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                                <Chip
                                                    size="small"
                                                    variant="outlined"
                                                    icon={
                                                        <DatabaseEngineIcon
                                                            engine={row.engineId}
                                                            label={engineName}
                                                            size={14}
                                                            sx={{ml: 0.75}}
                                                        />
                                                    }
                                                    label={engineName}
                                                />
                                            </TableCell>

                                            <TableCell sx={{py: 1.5, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums"}}>
                                                <Typography variant="body2" sx={{fontWeight: 600}}>
                                                    {formatSecondsDuration(durationSec)}
                                                </Typography>
                                                {row.status === "READY" && (
                                                    <Typography variant="caption" sx={{color: "success.main", display: "block"}}>
                                                        Đang tính giờ
                                                    </Typography>
                                                )}
                                            </TableCell>

                                            <TableCell
                                                align="right"
                                                sx={{py: 1.5, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums"}}
                                            >
                                                <Typography variant="body2" sx={{fontWeight: 500}}>
                                                    {(row.queryCount || 0).toLocaleString("vi-VN")}
                                                </Typography>
                                            </TableCell>

                                            <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                                <Stack direction="row" spacing={0.75} sx={{alignItems: "center", flexWrap: "wrap", rowGap: 0.5}}>
                                                    <StatusBadge size="small" status={statusMeta.badgeStatus}>
                                                        {statusMeta.label}
                                                    </StatusBadge>
                                                    {reasonMeta && (
                                                        <Box
                                                            component="span"
                                                            sx={(theme) => {
                                                                const tone = reasonMeta.color === "default"
                                                                    ? theme.palette.text.secondary
                                                                    : (theme.palette[reasonMeta.color]?.main || theme.palette.text.secondary);
                                                                return {
                                                                    px: 0.9,
                                                                    py: 0.25,
                                                                    borderRadius: 1,
                                                                    fontSize: "0.72rem",
                                                                    fontWeight: 500,
                                                                    color: tone,
                                                                    backgroundColor: reasonMeta.color === "default"
                                                                        ? theme.palette.action.hover
                                                                        : alpha(tone, theme.palette.mode === "dark" ? 0.16 : 0.1)
                                                                };
                                                            }}
                                                        >
                                                            {reasonMeta.label}
                                                        </Box>
                                                    )}
                                                </Stack>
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
                                                {formatDateTime(row.createdAt)}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {total > pageSize && (
                        <TablePagination
                            component="div"
                            count={total}
                            page={Math.max(0, page - 1)}
                            rowsPerPage={pageSize}
                            rowsPerPageOptions={[pageSize]}
                            onPageChange={(_, nextPage) => onPageChange(nextPage + 1)}
                            labelDisplayedRows={({from, to, count}) => `${from}–${to} / ${count}`}
                            sx={{borderTop: "1px solid", borderColor: "divider"}}
                        />
                    )}
                </>
            )}
        </Paper>
    );
};
