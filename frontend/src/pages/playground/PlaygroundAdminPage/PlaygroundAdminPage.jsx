import {Suspense, useMemo, useState} from "react";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Divider,
    InputAdornment,
    Paper,
    Stack,
    Tab,
    Tabs,
    TextField,
    Typography
} from "@mui/material";
import {SearchOutlined, SettingsOutlined} from "@mui/icons-material";
import {
    PLAYGROUND_ADMIN_ACTIONS,
    PLAYGROUND_FALLBACK_ENGINE
} from "@constants/playgroundConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {stopPlaygroundAdminSession} from "@services/playgroundService.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {formatUnixDateTime} from "@utils/date/dateHelpers.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {usePlaygroundMonitor} from "./usePlaygroundMonitor.js";
import {AdminActionDialog} from "./components/AdminActionDialog.jsx";
import {PlaygroundSummaryStats} from "./components/PlaygroundSummaryStats.jsx";
import {SessionRowItem} from "./components/SessionRowItem.jsx";

const DeleteConfirmDialog = lazyNamed(
    () => import("@ui/modal/DeleteConfirmDialog.jsx"),
    "DeleteConfirmDialog"
);

const formatLimitsText = (limits) => {
    if (!limits) return "—";
    return `${limits.ttl} phút · ${limits.capacity} phiên · ${limits.cpu}% CPU · ${limits.memory} MiB`;
};

export const PlaygroundAdminPage = () => {
    useDocumentTitle("Phiên Playground");

    const {data, isOffline} = usePlaygroundMonitor();
    const {showSuccess, showError} = useAppSnackbar();
    const [tab, setTab] = useState(0);
    const [search, setSearch] = useState("");
    const [dialog, setDialog] = useState(null);
    const [stopTarget, setStopTarget] = useState(null);

    const engineList = useMemo(
        () => (data?.engines?.length ? data.engines : [PLAYGROUND_FALLBACK_ENGINE]),
        [data]
    );

    const getEngineName = (id) => {
        return engineList.find((item) => item.id === id)?.displayName || id || engineList[0].displayName;
    };

    const handleConfirmStop = async () => {
        if (!stopTarget) return;
        const target = stopTarget;
        try {
            await stopPlaygroundAdminSession(target.userId, target.id);
            showSuccess("Đã dừng phiên Playground thành công.");
        } catch (err) {
            const detail = err.response?.data?.detail;
            showError(typeof detail === "string" ? detail : "Không thể dừng phiên Playground.");
        }
    };

    if (!data) {
        if (isOffline) {
            return (
                <Box sx={{pb: 6}}>
                    <Alert severity="error" sx={{borderRadius: 1.5}}>
                        Không thể tải dữ liệu quản trị. Kiểm tra quyền truy cập và kết nối.
                    </Alert>
                </Box>
            );
        }
        return (
            <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                <CircularProgress size={32} />
            </Box>
        );
    }

    const {sessions, settings, engineSettings, defaultEngine, audit, offset} = data;
    const keyword = search.trim().toLowerCase();
    const filteredSessions = sessions.filter((row) => (
        [row.userName, row.userId, row.name, row.id, row.dataset, getEngineName(row.engine)]
            .join(" ")
            .toLowerCase()
            .includes(keyword)
    ));

    return (
        <Box sx={{pb: 6}}>
            <Stack spacing={2.5}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", md: "row"},
                        justifyContent: "space-between",
                        alignItems: {xs: "flex-start", md: "center"},
                        gap: 2
                    }}
                >
                    <Box sx={{minWidth: 0}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                            Phiên Playground
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            {engineList.map((item) => item.displayName).join(", ")} · {settings.ttl} phút mặc định ·{" "}
                            {settings.cpu}% CPU và {settings.memory} MiB mỗi phiên
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center", flexShrink: 0}}>
                        <StatusBadge size="small" status={isOffline ? "warning" : "success"}>
                            {isOffline ? "Mất kết nối" : "Trực tuyến"}
                        </StatusBadge>
                        <Button
                            variant="outlined"
                            startIcon={<SettingsOutlined />}
                            disabled={isOffline}
                            onClick={() => setDialog({action: "settings"})}
                        >
                            Cấu hình
                        </Button>
                    </Stack>
                </Box>

                <PlaygroundSummaryStats sessions={sessions} settings={settings} />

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
                        direction="row"
                        sx={{
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            px: 2,
                            py: 1,
                            gap: 1.5
                        }}
                    >
                        <Tabs value={tab} onChange={(_, value) => setTab(value)}>
                            <Tab label={`Phiên (${sessions.length})`} />
                            <Tab label="Nhật ký quản trị" />
                        </Tabs>

                        {tab === 0 && (
                            <TextField
                                size="small"
                                placeholder="Tìm người dùng, tên hoặc mã phiên"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                sx={{width: {xs: "100%", sm: 300}}}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                            </InputAdornment>
                                        )
                                    }
                                }}
                            />
                        )}
                    </Stack>

                    <Divider />

                    {tab === 0 ? (
                        filteredSessions.length > 0 ? (
                            filteredSessions.map((row) => (
                                <SessionRowItem
                                    key={row.id}
                                    row={row}
                                    engineName={getEngineName(row.engine)}
                                    offset={offset}
                                    isOffline={isOffline}
                                    onViewDetails={() => setDialog({action: "details", row})}
                                    onExtend={() => setDialog({action: "extend", row})}
                                    onStop={() => setStopTarget(row)}
                                />
                            ))
                        ) : (
                            <CardEmptyState
                                message={search ? "Không tìm thấy phiên phù hợp." : "Chưa có phiên Playground nào."}
                            />
                        )
                    ) : audit.length > 0 ? (
                        audit.map((entry, idx) => (
                            <Box
                                key={`${entry.at}-${idx}`}
                                sx={{
                                    p: 2,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    "&:last-child": {borderBottom: 0},
                                    overflowWrap: "anywhere"
                                }}
                            >
                                <Typography variant="subtitle2" sx={{fontWeight: 600}}>
                                    {PLAYGROUND_ADMIN_ACTIONS[entry.action]} · {entry.actor} #{entry.actorId}
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                                    {formatUnixDateTime(entry.at)} ·{" "}
                                    {entry.sid
                                        ? `${entry.name} (#${entry.userId})${entry.engine ? ` · ${getEngineName(entry.engine)}` : ""} · ${entry.sid}`
                                        : `${entry.engine ? `${getEngineName(entry.engine)} · ` : ""}${formatLimitsText(entry.limits)}`}
                                </Typography>
                            </Box>
                        ))
                    ) : (
                        <CardEmptyState message="Chưa có thao tác quản trị." />
                    )}
                </Paper>
            </Stack>

            {dialog && (
                <AdminActionDialog
                    {...dialog}
                    settings={settings}
                    engineSettings={engineSettings}
                    engines={engineList}
                    defaultEngine={defaultEngine}
                    onClose={() => setDialog(null)}
                />
            )}

            <Suspense fallback={null}>
                {stopTarget && (
                    <DeleteConfirmDialog
                        open={Boolean(stopTarget)}
                        onClose={() => setStopTarget(null)}
                        onConfirm={handleConfirmStop}
                        title="Xác nhận dừng phiên Playground?"
                        entityLabel="phiên"
                        itemName={`${stopTarget.name} · ${stopTarget.userName || "Người dùng"} #${stopTarget.userId}`}
                        description="Dừng ngay sẽ xóa toàn bộ dữ liệu của phiên này. Thao tác không thể hoàn tác."
                        confirmText="Dừng phiên"
                    />
                )}
            </Suspense>
        </Box>
    );
};
