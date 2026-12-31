import {useEffect, useState} from "react";
import {
    Box,
    IconButton,
    LinearProgress,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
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
import {
    InfoOutlined,
    MoreHoriz,
    MoreTimeOutlined,
    StopCircleOutlined
} from "@mui/icons-material";
import {PLAYGROUND_SESSION_STATUS} from "@constants/playgroundConstants.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";

const TtlCell = ({row, offsetMs, now}) => {
    if (!row.expiresAt) {
        return <Typography variant="body2" sx={{color: "text.secondary"}}>—</Typography>;
    }

    const expiresMs = Date.parse(row.expiresAt);
    const createdMs = row.createdAt ? Date.parse(row.createdAt) : (expiresMs - 3600 * 1000);
    const left = Math.max(0, Math.ceil((expiresMs - now - offsetMs) / 1000));
    const duration = Math.max(1, (expiresMs - createdMs) / 1000);
    const mins = Math.floor(left / 60);
    const secs = String(left % 60).padStart(2, "0");

    return (
        <Box sx={{minWidth: 92, fontVariantNumeric: "tabular-nums"}}>
            <Typography variant="body2" sx={{fontWeight: 500, fontSize: "0.8125rem"}}>
                {mins}p {secs}s
            </Typography>
            <LinearProgress
                variant="determinate"
                value={Math.min(100, (100 * left) / duration)}
                color={left < 300 ? "warning" : "primary"}
                sx={{mt: 0.5, height: 4, borderRadius: 2}}
            />
        </Box>
    );
};

export const ActiveSessionsTable = ({
    sessions,
    getEngineName,
    offsetMs,
    isOffline,
    onViewDetails,
    onExtend,
    onStop
}) => {
    const [now, setNow] = useState(() => Date.now());
    const [menuState, setMenuState] = useState({anchor: null, row: null});

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const closeMenu = () => setMenuState({anchor: null, row: null});
    const activeRow = menuState.row;

    return (
        <>
            <TableContainer>
                <Table size="small" sx={{minWidth: 740}}>
                    <TableHead>
                        <TableRow sx={{backgroundColor: "action.hover"}}>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pl: 2.5}}>
                                Phiên
                            </TableCell>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                Engine
                            </TableCell>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                CPU
                            </TableCell>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                RAM
                            </TableCell>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                Còn lại
                            </TableCell>
                            <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                                Trạng thái
                            </TableCell>
                            <TableCell
                                align="right"
                                sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pr: 2.5}}
                            >
                                Thao tác
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {sessions.map((row) => {
                            const statusMeta = PLAYGROUND_SESSION_STATUS[row.status] || PLAYGROUND_SESSION_STATUS.PROVISIONING;
                            const engineName = getEngineName(row.engine);

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    sx={{"&:last-child td": {borderBottom: 0}}}
                                >
                                    <TableCell sx={{py: 1.5, pl: 2.5}}>
                                        <Typography variant="body2" sx={{fontWeight: 600}}>
                                            {row.name}
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            {row.userName || "Người dùng"} #{row.userId} · {row.datasetName || row.dataset}
                                        </Typography>
                                    </TableCell>

                                    <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                        <Stack direction="row" spacing={0.875} sx={{alignItems: "center"}}>
                                            <DatabaseEngineIcon engine={row.engine} label={engineName} size={17} />
                                            <Typography variant="body2">{engineName}</Typography>
                                        </Stack>
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            py: 1.5,
                                            whiteSpace: "nowrap",
                                            fontFamily: '"JetBrains Mono", monospace',
                                            fontSize: "0.8rem",
                                            fontVariantNumeric: "tabular-nums"
                                        }}
                                    >
                                        {row.usage?.cpu != null ? `${row.usage.cpu.toFixed(2)}%` : "—"}
                                    </TableCell>

                                    <TableCell
                                        sx={{
                                            py: 1.5,
                                            whiteSpace: "nowrap",
                                            fontFamily: '"JetBrains Mono", monospace',
                                            fontSize: "0.8rem",
                                            fontVariantNumeric: "tabular-nums"
                                        }}
                                    >
                                        {row.usage?.memory != null ? `${row.usage.memory.toFixed(1)} MiB` : "—"}
                                    </TableCell>

                                    <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                        <TtlCell row={row} offsetMs={offsetMs} now={now} />
                                    </TableCell>

                                    <TableCell sx={{py: 1.5, whiteSpace: "nowrap"}}>
                                        <StatusBadge size="small" status={statusMeta.badgeStatus}>
                                            {statusMeta.label}
                                        </StatusBadge>
                                    </TableCell>

                                    <TableCell align="right" sx={{py: 1.5, pr: 2}}>
                                        <Tooltip title="Thao tác">
                                            <IconButton
                                                size="small"
                                                aria-label="Thao tác phiên"
                                                onClick={(event) => setMenuState({anchor: event.currentTarget, row})}
                                            >
                                                <MoreHoriz fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Menu
                anchorEl={menuState.anchor}
                open={Boolean(menuState.anchor && activeRow)}
                onClose={closeMenu}
                anchorOrigin={{vertical: "bottom", horizontal: "right"}}
                transformOrigin={{vertical: "top", horizontal: "right"}}
                slotProps={{
                    paper: {
                        sx: {
                            minWidth: 180,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider"
                        }
                    }
                }}
            >
                <MenuItem
                    onClick={() => {
                        const row = activeRow;
                        closeMenu();
                        if (row) onViewDetails(row);
                    }}
                >
                    <ListItemIcon sx={{minWidth: 30}}>
                        <InfoOutlined fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Chi tiết phiên" slotProps={{primary: {sx: {fontSize: "0.84rem"}}}} />
                </MenuItem>

                <MenuItem
                    disabled={isOffline || !activeRow?.limits || activeRow?.status !== "READY"}
                    onClick={() => {
                        const row = activeRow;
                        closeMenu();
                        if (row) onExtend(row);
                    }}
                >
                    <ListItemIcon sx={{minWidth: 30}}>
                        <MoreTimeOutlined fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Gia hạn +30 phút" slotProps={{primary: {sx: {fontSize: "0.84rem"}}}} />
                </MenuItem>

                <MenuItem
                    disabled={isOffline || activeRow?.status === "PROVISIONING"}
                    onClick={() => {
                        const row = activeRow;
                        closeMenu();
                        if (row) onStop(row);
                    }}
                    sx={{color: "error.main"}}
                >
                    <ListItemIcon sx={{minWidth: 30, color: "error.main"}}>
                        <StopCircleOutlined fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Dừng phiên" slotProps={{primary: {sx: {fontSize: "0.84rem"}}}} />
                </MenuItem>
            </Menu>
        </>
    );
};
