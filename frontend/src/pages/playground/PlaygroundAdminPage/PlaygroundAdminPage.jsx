import {Suspense, useEffect, useMemo, useRef, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Grid,
    InputAdornment,
    MenuItem,
    Paper,
    Stack,
    Tab,
    Tabs,
    TextField,
    Typography
} from "@mui/material";
import {Add, RestartAltOutlined, SearchOutlined, SettingsOutlined} from "@mui/icons-material";
import {PLAYGROUND_ADMIN_ACTIONS, PLAYGROUND_FALLBACK_ENGINE} from "@constants/playgroundConstants.js";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {
    deletePlaygroundAdminDataset,
    getPlaygroundAdminAudit,
    getPlaygroundAdminDatasets,
    resetPlaygroundAdminDatasets,
    stopPlaygroundAdminSession,
    togglePlaygroundAdminDatasetStatus
} from "@services/playgroundService.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {usePlaygroundMonitor} from "./usePlaygroundMonitor.js";
import {ActiveSessionsTable} from "./components/ActiveSessionsTable.jsx";
import {AdminActionDialog} from "./components/AdminActionDialog.jsx";
import {AuditLogTable} from "./components/AuditLogTable.jsx";
import {DatabaseEnginesCard} from "./components/DatabaseEnginesCard.jsx";
import {DatasetsTable} from "./components/DatasetsTable.jsx";
import {PlaygroundSummaryStats} from "./components/PlaygroundSummaryStats.jsx";
import {QuotaPolicyPanel} from "./components/QuotaPolicyPanel.jsx";
import {ResourceUtilizationCard} from "./components/ResourceUtilizationCard.jsx";

const DeleteConfirmDialog = lazyNamed(
    () => import("@ui/modal/DeleteConfirmDialog.jsx"),
    "DeleteConfirmDialog"
);

export const PlaygroundAdminPage = () => {
    useDocumentTitle("Phiên Playground");

    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const queryClient = useQueryClient();
    const {data, samples, isOffline} = usePlaygroundMonitor();
    const {showSuccess, showError} = useAppSnackbar();
    const tabParam = searchParams.get("tab");
    const tab = tabParam === "datasets" ? 1 : tabParam === "quota" ? 2 : tabParam === "audit" ? 3 : 0;
    const handleTabChange = (_, value) => {
        const next = new URLSearchParams(searchParams);
        if (value === 1) next.set("tab", "datasets");
        else if (value === 2) next.set("tab", "quota");
        else if (value === 3) next.set("tab", "audit");
        else next.delete("tab");
        setSearchParams(next, {replace: true});
    };
    const [search, setSearch] = useState("");
    const [datasetSearch, setDatasetSearch] = useState("");
    const [auditPage, setAuditPage] = useState(1);
    const [auditAction, setAuditAction] = useState("");
    const lastAuditIdRef = useRef(null);
    const [dialog, setDialog] = useState(null);
    const [stopTarget, setStopTarget] = useState(null);
    const [deleteDatasetTarget, setDeleteDatasetTarget] = useState(null);
    const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
    const [togglingKey, setTogglingKey] = useState(null);

    const {data: adminDatasetPayload, refetch: refetchDatasets} = useQuery({
        queryKey: ["playground-admin-datasets"],
        queryFn: getPlaygroundAdminDatasets,
        enabled: Boolean(data),
        staleTime: 10000
    });

    const {data: auditPayload} = useQuery({
        queryKey: ["playground-admin-audit", auditPage, auditAction],
        queryFn: () => getPlaygroundAdminAudit({page: auditPage, size: 20, action: auditAction}),
        enabled: Boolean(data),
        staleTime: 10000
    });

    const latestAuditId = data?.latestAuditId ?? 0;
    useEffect(() => {
        if (!data) return;
        if (lastAuditIdRef.current !== null && lastAuditIdRef.current !== latestAuditId) {
            queryClient.invalidateQueries({queryKey: ["playground-admin-audit"]});
            queryClient.invalidateQueries({queryKey: ["playground-admin-datasets"]});
            queryClient.invalidateQueries({queryKey: ["playground-admin-quota-policy"]});
        }
        lastAuditIdRef.current = latestAuditId;
    }, [data, latestAuditId, queryClient]);

    const engineList = useMemo(
        () => (data?.engines?.length ? data.engines : [PLAYGROUND_FALLBACK_ENGINE]),
        [data]
    );

    const allEngines = useMemo(() => {
        if (adminDatasetPayload?.engines?.length) return adminDatasetPayload.engines;
        if (data?.allEngines?.length) return data.allEngines;
        return engineList.map((item) => ({
            id: item.id,
            displayName: item.displayName,
            enabled: item.enabled ?? true
        }));
    }, [adminDatasetPayload, data, engineList]);

    const datasets = useMemo(
        () => adminDatasetPayload?.datasets ?? [],
        [adminDatasetPayload]
    );

    const auditItems = auditPayload?.items ?? [];
    const auditTotal = auditPayload?.total ?? 0;

    const getEngineName = (id) => (
        allEngines.find((item) => item.id === id)?.displayName
        || engineList.find((item) => item.id === id)?.displayName
        || id
        || engineList[0].displayName
    );

    const invalidateDatasets = () => {
        queryClient.invalidateQueries({queryKey: ["playground-admin-datasets"]});
        queryClient.invalidateQueries({queryKey: ["playground-defaults"]});
        refetchDatasets();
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

    const handleToggleDataset = async (item, nextEnabled) => {
        setTogglingKey(item.key);
        try {
            await togglePlaygroundAdminDatasetStatus(item.key, nextEnabled);
            showSuccess(nextEnabled ? `Đã bật dữ liệu mẫu "${item.name}".` : `Đã ẩn dữ liệu mẫu "${item.name}".`);
            invalidateDatasets();
        } catch (err) {
            const detail = err.response?.data?.detail;
            showError(typeof detail === "string" ? detail : "Không thể cập nhật trạng thái dữ liệu mẫu.");
        } finally {
            setTogglingKey(null);
        }
    };

    const handleConfirmDeleteDataset = async () => {
        if (!deleteDatasetTarget) return;
        const target = deleteDatasetTarget;
        try {
            await deletePlaygroundAdminDataset(target.key);
            showSuccess(`Đã xóa dữ liệu mẫu "${target.name}".`);
            invalidateDatasets();
        } catch (err) {
            const detail = err.response?.data?.detail;
            showError(typeof detail === "string" ? detail : "Không thể xóa dữ liệu mẫu.");
        }
    };

    const handleConfirmResetDatasets = async () => {
        try {
            await resetPlaygroundAdminDatasets();
            showSuccess("Đã khôi phục bộ dữ liệu mẫu mặc định.");
            invalidateDatasets();
        } catch (err) {
            const detail = err.response?.data?.detail;
            showError(typeof detail === "string" ? detail : "Không thể khôi phục dữ liệu mẫu mặc định.");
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

    const {sessions, defaultEngine, offsetMs} = data;
    const defaultSettings = (
        engineList.find((item) => item.id === defaultEngine)?.limits
        || engineList[0].limits
        || PLAYGROUND_FALLBACK_ENGINE.limits
    );
    const keyword = search.trim().toLowerCase();
    const filteredSessions = sessions.filter((row) => (
        [row.userName, row.userId, row.name, row.id, row.dataset, row.datasetName, getEngineName(row.engine)]
            .join(" ")
            .toLowerCase()
            .includes(keyword)
    ));

    const datasetKeyword = datasetSearch.trim().toLowerCase();
    const filteredDatasets = datasets.filter((item) => (
        [item.name, item.key, item.description]
            .join(" ")
            .toLowerCase()
            .includes(datasetKeyword)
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
                            Quản lý và giám sát môi trường thực thi SQL theo thời gian thực
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center", flexShrink: 0}}>
                        <StatusBadge size="small" status={isOffline ? "warning" : "success"}>
                            {isOffline ? "Mất kết nối" : "Trực tuyến"}
                        </StatusBadge>
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<SettingsOutlined sx={{fontSize: 17}} />}
                            disabled={isOffline}
                            onClick={() => setDialog({action: "settings"})}
                        >
                            Cấu hình
                        </Button>
                    </Stack>
                </Box>

                <PlaygroundSummaryStats sessions={sessions} settings={defaultSettings} />

                <Grid container spacing={2}>
                    <Grid size={{xs: 12, lg: 8}}>
                        <ResourceUtilizationCard samples={samples} />
                    </Grid>
                    <Grid size={{xs: 12, lg: 4}}>
                        <DatabaseEnginesCard
                            engines={engineList}
                            sessions={sessions}
                            defaultEngine={defaultEngine}
                            defaultSettings={defaultSettings}
                            isOffline={isOffline}
                        />
                    </Grid>
                </Grid>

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
                            gap: 1.5,
                            borderBottom: "1px solid",
                            borderColor: "divider"
                        }}
                    >
                        <Tabs
                            value={tab}
                            onChange={handleTabChange}
                            sx={{
                                minHeight: 48,
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontWeight: 600,
                                    fontSize: "0.875rem",
                                    minHeight: 48,
                                    px: 2
                                }
                            }}
                        >
                            <Tab label={`Phiên đang hoạt động (${sessions.length})`} />
                            <Tab label={`Dữ liệu mẫu (${datasets.length})`} />
                            <Tab label="Hạn mức sử dụng" />
                            <Tab label={`Nhật ký quản trị (${auditTotal})`} />
                        </Tabs>

                        {tab === 0 && (
                            <TextField
                                size="small"
                                placeholder="Tìm người dùng, tên hoặc mã phiên"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                sx={{width: {xs: "100%", sm: 300}, my: 0.75}}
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

                        {tab === 1 && (
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    rowGap: 1,
                                    my: 0.75,
                                    width: {xs: "100%", md: "auto"}
                                }}
                            >
                                <TextField
                                    size="small"
                                    placeholder="Tìm dữ liệu mẫu"
                                    value={datasetSearch}
                                    onChange={(e) => setDatasetSearch(e.target.value)}
                                    sx={{width: {xs: "100%", sm: 220}}}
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
                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="inherit"
                                    startIcon={<RestartAltOutlined sx={{fontSize: 17}} />}
                                    disabled={isOffline}
                                    onClick={() => setIsResetConfirmOpen(true)}
                                >
                                    Khôi phục mặc định
                                </Button>
                                <Button
                                    size="small"
                                    variant="contained"
                                    startIcon={<Add sx={{fontSize: 17}} />}
                                    disabled={isOffline}
                                    onClick={() => navigate(ADMIN_PATHS.PLAYGROUND_DATASETS_CREATE)}
                                >
                                    Thêm dữ liệu mẫu
                                </Button>
                            </Stack>
                        )}

                        {tab === 3 && (
                            <TextField
                                select
                                size="small"
                                value={auditAction}
                                onChange={(e) => {
                                    setAuditAction(e.target.value);
                                    setAuditPage(1);
                                }}
                                sx={{width: {xs: "100%", sm: 220}, my: 0.75}}
                            >
                                <MenuItem value="">Tất cả hành động</MenuItem>
                                {Object.entries(PLAYGROUND_ADMIN_ACTIONS)
                                    .filter(([key]) => key !== "details")
                                    .map(([key, label]) => (
                                        <MenuItem key={key} value={key}>
                                            {label}
                                        </MenuItem>
                                    ))}
                            </TextField>
                        )}
                    </Stack>

                    {tab === 0 ? (
                        filteredSessions.length > 0 ? (
                            <ActiveSessionsTable
                                sessions={filteredSessions}
                                getEngineName={getEngineName}
                                offsetMs={offsetMs}
                                isOffline={isOffline}
                                onViewDetails={(row) => setDialog({action: "details", row})}
                                onExtend={(row) => setDialog({action: "extend", row})}
                                onStop={(row) => setStopTarget(row)}
                            />
                        ) : (
                            <CardEmptyState
                                message={search ? "Không tìm thấy phiên phù hợp." : "Chưa có phiên Playground nào."}
                            />
                        )
                    ) : tab === 1 ? (
                        filteredDatasets.length > 0 ? (
                            <DatasetsTable
                                datasets={filteredDatasets}
                                getEngineName={getEngineName}
                                togglingKey={togglingKey}
                                isOffline={isOffline}
                                onToggleEnabled={handleToggleDataset}
                                onEdit={(item) => navigate(ADMIN_PATHS.PLAYGROUND_DATASET_EDIT_PATH(item.key))}
                                onDelete={(item) => setDeleteDatasetTarget(item)}
                            />
                        ) : (
                            <CardEmptyState
                                message={datasetSearch ? "Không tìm thấy dữ liệu mẫu phù hợp." : "Chưa có dữ liệu mẫu nào."}
                            />
                        )
                    ) : tab === 2 ? (
                        <QuotaPolicyPanel isOffline={isOffline} />
                    ) : auditItems.length > 0 ? (
                        <AuditLogTable
                            audit={auditItems}
                            total={auditTotal}
                            page={auditPage}
                            size={20}
                            onPageChange={setAuditPage}
                            getEngineName={getEngineName}
                        />
                    ) : (
                        <CardEmptyState message="Chưa có thao tác quản trị." />
                    )}
                </Paper>
            </Stack>

            {dialog && (
                <AdminActionDialog
                    {...dialog}
                    defaultSettings={defaultSettings}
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
                {deleteDatasetTarget && (
                    <DeleteConfirmDialog
                        open={Boolean(deleteDatasetTarget)}
                        onClose={() => setDeleteDatasetTarget(null)}
                        onConfirm={handleConfirmDeleteDataset}
                        title="Xác nhận xóa dữ liệu mẫu?"
                        entityLabel="dữ liệu mẫu"
                        itemName={`${deleteDatasetTarget.name} (${deleteDatasetTarget.key})`}
                        description="Dữ liệu mẫu và các tệp SQL khởi tạo trên MinIO sẽ bị xóa vĩnh viễn. Các phiên đang chạy sẽ không bị ảnh hưởng."
                        confirmText="Xóa dữ liệu mẫu"
                    />
                )}
                {isResetConfirmOpen && (
                    <DeleteConfirmDialog
                        open={isResetConfirmOpen}
                        onClose={() => setIsResetConfirmOpen(false)}
                        onConfirm={handleConfirmResetDatasets}
                        title="Khôi phục dữ liệu mẫu mặc định?"
                        entityLabel="bộ dữ liệu mẫu"
                        itemName="Cửa hàng, Trường học, Nhân sự, Database trống"
                        description="4 dữ liệu mẫu mặc định sẽ được đặt lại về cấu hình và SQL khởi tạo gốc. Các dữ liệu mẫu tùy chỉnh bạn tạo thêm vẫn được giữ nguyên."
                        confirmText="Khôi phục"
                    />
                )}
            </Suspense>
        </Box>
    );
};
