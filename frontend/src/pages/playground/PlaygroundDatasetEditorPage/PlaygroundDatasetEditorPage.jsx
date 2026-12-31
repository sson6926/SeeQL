import {useEffect, useMemo, useRef, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    FormControlLabel,
    Grid,
    MenuItem,
    Paper,
    Stack,
    Switch,
    Tab,
    Tabs,
    TextField,
    Typography
} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {
    ArrowBack,
    ContentCopyOutlined,
    SaveOutlined,
    UploadFileOutlined
} from "@mui/icons-material";
import {
    PLAYGROUND_DATASET_COLORS,
    PLAYGROUND_DATASET_ICONS
} from "@constants/playgroundConstants.js";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {
    createPlaygroundAdminDataset,
    getPlaygroundAdminDatasetDetail,
    getPlaygroundAdminDatasets,
    updatePlaygroundAdminDataset
} from "@services/playgroundService.js";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {DatasetIcon} from "../DatasetIcon.jsx";
import {resolveDatasetColor} from "../datasetVisuals.js";

const SLUG_REGEX = /^[a-z0-9][a-z0-9_-]{0,31}$/;
const MAX_SQL_BYTES = 5 * 1024 * 1024;
const FALLBACK_ENGINES = [{id: "sqlite", displayName: "SQLite 3", enabled: true}];

const buildEngineDrafts = (allEngines, existingEngines = null) => {
    const existingMap = new Map((existingEngines || []).map((item) => [item.engineId, item]));
    const drafts = allEngines.reduce((acc, engine) => {
        const match = existingMap.get(engine.id);
        acc[engine.id] = {
            engineId: engine.id,
            active: existingEngines ? Boolean(match?.active) : Boolean(engine.enabled),
            initSql: match?.initSql ?? "",
            exampleSql: match?.exampleSql ?? ""
        };
        return acc;
    }, {});
    if (!existingEngines && !Object.values(drafts).some((item) => item.active) && allEngines[0]) {
        drafts[allEngines[0].id].active = true;
    }
    return drafts;
};

const formatSqlSize = (text) => {
    const bytes = new Blob([text || ""]).size;
    if (!bytes) return "Trống";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const DatasetEditorForm = ({datasetKey, detail, engineList}) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const fileInputRef = useRef(null);
    const isEdit = Boolean(datasetKey);

    const isSystem = Boolean(detail?.isSystem);
    const [key, setKey] = useState(detail?.key || datasetKey || "");
    const [name, setName] = useState(detail?.name || "");
    const [description, setDescription] = useState(detail?.description || "");
    const [iconKey, setIconKey] = useState(detail?.iconKey || "database");
    const [colorKey, setColorKey] = useState(detail?.colorKey || "primary");
    const [enabled, setEnabled] = useState(detail ? Boolean(detail.enabled) : true);
    const [sortOrder, setSortOrder] = useState(detail?.sortOrder ?? 100);
    const [engineDrafts, setEngineDrafts] = useState(() =>
        buildEngineDrafts(engineList, detail ? detail.engines || [] : null)
    );
    const [activeEngineTab, setActiveEngineTab] = useState(() => {
        const drafts = buildEngineDrafts(engineList, detail ? detail.engines || [] : null);
        const firstActive = engineList.find((item) => drafts[item.id]?.active) || engineList[0];
        return firstActive?.id || "sqlite";
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const selectedEngineIds = useMemo(
        () => engineList.filter((eng) => engineDrafts[eng.id]?.active).map((eng) => eng.id),
        [engineList, engineDrafts]
    );

    const currentEngineId = selectedEngineIds.includes(activeEngineTab)
        ? activeEngineTab
        : (selectedEngineIds[0] || engineList[0]?.id);
    const currentDraft = engineDrafts[currentEngineId] || {
        engineId: currentEngineId,
        active: true,
        initSql: "",
        exampleSql: ""
    };

    const previewColor = resolveDatasetColor(theme, colorKey);
    const backUrl = `${ADMIN_PATHS.PLAYGROUND}?tab=datasets`;

    const toggleEngine = (engineId, checked) => {
        setEngineDrafts((prev) => ({
            ...prev,
            [engineId]: {
                ...(prev[engineId] || {engineId, initSql: "", exampleSql: ""}),
                active: checked
            }
        }));
        if (checked) {
            setActiveEngineTab(engineId);
        }
    };

    const updateEngineField = (engineId, field, value) => {
        setEngineDrafts((prev) => ({
            ...prev,
            [engineId]: {
                ...(prev[engineId] || {engineId, active: true, initSql: "", exampleSql: ""}),
                [field]: value
            }
        }));
    };

    const handleCopySqlToOtherEngines = () => {
        const source = engineDrafts[currentEngineId];
        if (!source) return;
        setEngineDrafts((prev) => {
            const next = {...prev};
            for (const eid of selectedEngineIds) {
                if (eid !== currentEngineId) {
                    next[eid] = {
                        ...next[eid],
                        initSql: source.initSql,
                        exampleSql: source.exampleSql
                    };
                }
            }
            return next;
        });
        showSuccess("Đã sao chép SQL sang các hệ quản trị đang chọn.");
    };

    const handleSqlFilePicked = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        if (file.size > MAX_SQL_BYTES) {
            showError("Tệp SQL vượt quá giới hạn 5 MB.");
            return;
        }
        try {
            const text = await file.text();
            updateEngineField(currentEngineId, "initSql", text);
            showSuccess(`Đã nạp nội dung từ ${file.name}.`);
        } catch {
            showError("Không thể đọc nội dung tệp SQL.");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage("");

        const normalizedKey = key.trim().toLowerCase();
        if (!isEdit && !SLUG_REGEX.test(normalizedKey)) {
            setErrorMessage("Mã dữ liệu mẫu chỉ gồm chữ thường, số, '-' hoặc '_' (tối đa 32 ký tự).");
            return;
        }
        if (!name.trim()) {
            setErrorMessage("Tên dữ liệu mẫu không được để trống.");
            return;
        }
        if (selectedEngineIds.length === 0) {
            setErrorMessage("Cần chọn ít nhất một hệ quản trị hỗ trợ.");
            return;
        }

        const enginesPayload = engineList
            .map((eng) => engineDrafts[eng.id])
            .filter((item) => item && (item.active || item.initSql?.trim() || item.exampleSql?.trim()))
            .map((item) => ({
                engineId: item.engineId,
                active: Boolean(item.active),
                initSql: item.initSql ?? "",
                exampleSql: item.exampleSql ?? ""
            }));

        const payload = {
            ...(isEdit ? {} : {key: normalizedKey}),
            name: name.trim(),
            description: description.trim(),
            iconKey,
            colorKey,
            enabled: isSystem ? true : enabled,
            sortOrder: Number.isFinite(Number(sortOrder)) ? Number(sortOrder) : 100,
            engines: enginesPayload
        };

        setIsSubmitting(true);
        try {
            if (isEdit) {
                await updatePlaygroundAdminDataset(datasetKey, payload);
                showSuccess(`Đã cập nhật dữ liệu mẫu "${payload.name}".`);
            } else {
                await createPlaygroundAdminDataset(payload);
                showSuccess(`Đã tạo dữ liệu mẫu "${payload.name}".`);
            }
            queryClient.invalidateQueries({queryKey: ["playground-admin-datasets"]});
            queryClient.invalidateQueries({queryKey: ["playground-defaults"]});
            navigate(backUrl);
        } catch (err) {
            const errDetail = err.response?.data?.detail;
            const message = typeof errDetail === "string"
                ? errDetail
                : Array.isArray(errDetail) && errDetail[0]?.msg
                    ? errDetail[0].msg
                    : "Không thể lưu dữ liệu mẫu.";
            setErrorMessage(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{pb: 6}}>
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
                        <Button
                            size="small"
                            color="inherit"
                            startIcon={<ArrowBack sx={{fontSize: 17}} />}
                            onClick={() => navigate(backUrl)}
                            sx={{mb: 0.75, px: 0.75, color: "text.secondary"}}
                        >
                            Quay lại Phiên Playground
                        </Button>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                            {isEdit ? `Chỉnh sửa dữ liệu mẫu: ${datasetKey}` : "Thêm dữ liệu mẫu mới"}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            Metadata được lưu trên MySQL (seeql_playground) và mã SQL khởi tạo lưu trên MinIO
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={1.25} sx={{flexShrink: 0}}>
                        <Button
                            variant="outlined"
                            color="inherit"
                            disabled={isSubmitting}
                            onClick={() => navigate(backUrl)}
                        >
                            Hủy
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={<SaveOutlined sx={{fontSize: 18}} />}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Đang lưu…" : isEdit ? "Lưu thay đổi" : "Tạo dữ liệu mẫu"}
                        </Button>
                    </Stack>
                </Box>

                {errorMessage && (
                    <Alert severity="error" sx={{borderRadius: 1.5}}>
                        {errorMessage}
                    </Alert>
                )}

                <Paper
                    variant="outlined"
                    sx={{
                        p: {xs: 2.5, sm: 3},
                        borderRadius: 1.5,
                        backgroundColor: "background.paper",
                        backgroundImage: "none"
                    }}
                >
                    <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 2.5}}>
                        Thông tin hiển thị
                    </Typography>

                    <Grid container spacing={3}>
                        <Grid size={{xs: 12, lg: 8}}>
                            <Stack spacing={3.25}>
                                <Grid container spacing={2}>
                                    <Grid size={{xs: 12, sm: 4}}>
                                        <TextField
                                            fullWidth
                                            required
                                            size="small"
                                            label="Mã định danh (key)"
                                            placeholder="vd: sakila, library"
                                            value={key}
                                            disabled={isEdit}
                                            helperText={isEdit ? "Không thể đổi mã sau khi tạo" : "Chữ thường, số, '-' hoặc '_'"}
                                            onChange={(e) => setKey(e.target.value.toLowerCase().slice(0, 32))}
                                        />
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 5}}>
                                        <TextField
                                            fullWidth
                                            required
                                            size="small"
                                            label="Tên hiển thị"
                                            placeholder="vd: Sakila Video Store"
                                            value={name}
                                            onChange={(e) => setName(e.target.value.slice(0, 64))}
                                        />
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 3}}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            type="number"
                                            label="Thứ tự"
                                            slotProps={{htmlInput: {min: 0, max: 9999}}}
                                            value={sortOrder}
                                            onChange={(e) => setSortOrder(e.target.value === "" ? "" : Number(e.target.value))}
                                        />
                                    </Grid>
                                </Grid>

                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Mô tả ngắn"
                                    placeholder="Mô tả các bảng hoặc kịch bản dữ liệu mẫu..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value.slice(0, 200))}
                                />

                                <Grid container spacing={2} sx={{alignItems: "center"}}>
                                    <Grid size={{xs: 12, sm: 4}}>
                                        <TextField
                                            select
                                            fullWidth
                                            size="small"
                                            label="Biểu tượng"
                                            value={iconKey}
                                            onChange={(e) => setIconKey(e.target.value)}
                                        >
                                            {PLAYGROUND_DATASET_ICONS.map((item) => (
                                                <MenuItem key={item.key} value={item.key}>
                                                    <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                                                        <DatasetIcon iconKey={item.key} sx={{fontSize: 18, color: "text.secondary"}} />
                                                        <span>{item.label}</span>
                                                    </Stack>
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 4}}>
                                        <TextField
                                            select
                                            fullWidth
                                            size="small"
                                            label="Màu nhấn"
                                            value={colorKey}
                                            onChange={(e) => setColorKey(e.target.value)}
                                        >
                                            {PLAYGROUND_DATASET_COLORS.map((item) => (
                                                <MenuItem key={item.key} value={item.key}>
                                                    <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                                                        <Box
                                                            sx={{
                                                                width: 12,
                                                                height: 12,
                                                                borderRadius: "50%",
                                                                backgroundColor: resolveDatasetColor(theme, item.key)
                                                            }}
                                                        />
                                                        <span>{item.label}</span>
                                                    </Stack>
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 4}}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={isSystem ? true : enabled}
                                                    disabled={isSystem}
                                                    onChange={(e) => setEnabled(e.target.checked)}
                                                />
                                            }
                                            label="Hiển thị với người dùng"
                                        />
                                    </Grid>
                                </Grid>
                            </Stack>
                        </Grid>

                        <Grid size={{xs: 12, lg: 4}}>
                            <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary", display: "block", mb: 1}}>
                                Xem trước thẻ trên DB Playground
                            </Typography>
                            <Box
                                sx={{
                                    p: 2.5,
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "background.default",
                                    minHeight: 148,
                                    display: "flex",
                                    flexDirection: "column"
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 42,
                                        height: 42,
                                        borderRadius: 1.5,
                                        display: "grid",
                                        placeItems: "center",
                                        color: previewColor,
                                        backgroundColor: alpha(previewColor, 0.14),
                                        mb: 2
                                    }}
                                >
                                    <DatasetIcon iconKey={iconKey} sx={{fontSize: 22}} />
                                </Box>
                                <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                                    {name.trim() || "Tên dữ liệu mẫu"}
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.6}}>
                                    {description.trim() || "Mô tả ngắn sẽ hiển thị trên thẻ chọn dữ liệu khởi đầu."}
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>

                <Paper
                    variant="outlined"
                    sx={{
                        borderRadius: 1.5,
                        overflow: "hidden",
                        backgroundColor: "background.paper",
                        backgroundImage: "none"
                    }}
                >
                    <Box sx={{p: {xs: 2.5, sm: 3}, pb: 2}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 1}}>
                            Hệ quản trị hỗ trợ &amp; Mã SQL khởi tạo
                        </Typography>
                        <Stack direction="row" spacing={1.5} sx={{flexWrap: "wrap", rowGap: 0.5}}>
                            {engineList.map((eng) => (
                                <FormControlLabel
                                    key={eng.id}
                                    control={
                                        <Checkbox
                                            size="small"
                                            checked={Boolean(engineDrafts[eng.id]?.active)}
                                            onChange={(e) => toggleEngine(eng.id, e.target.checked)}
                                        />
                                    }
                                    label={
                                        <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                                            <DatabaseEngineIcon engine={eng.id} label={eng.displayName} size={16} />
                                            <Typography variant="body2">
                                                {eng.displayName}
                                                {!eng.enabled && (
                                                    <Box component="span" sx={{color: "text.secondary", fontSize: "0.75rem", ml: 0.5}}>
                                                        (đang tắt)
                                                    </Box>
                                                )}
                                            </Typography>
                                        </Stack>
                                    }
                                />
                            ))}
                        </Stack>
                    </Box>

                    {selectedEngineIds.length > 0 && (
                        <>
                            <Stack
                                direction="row"
                                sx={{
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    px: 2.5,
                                    borderTop: "1px solid",
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "action.hover",
                                    flexWrap: "wrap",
                                    gap: 1
                                }}
                            >
                                <Tabs
                                    value={currentEngineId}
                                    onChange={(_, val) => setActiveEngineTab(val)}
                                    sx={{
                                        minHeight: 44,
                                        "& .MuiTab-root": {
                                            textTransform: "none",
                                            minHeight: 44,
                                            fontSize: "0.875rem",
                                            fontWeight: 600,
                                            px: 1.75
                                        }
                                    }}
                                >
                                    {selectedEngineIds.map((eid) => {
                                        const meta = engineList.find((item) => item.id === eid);
                                        return <Tab key={eid} value={eid} label={meta?.displayName || eid} />;
                                    })}
                                </Tabs>

                                <Stack direction="row" spacing={1} sx={{py: 0.75}}>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".sql,.txt,text/plain,application/sql"
                                        hidden
                                        onChange={handleSqlFilePicked}
                                    />
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        startIcon={<UploadFileOutlined sx={{fontSize: 16}} />}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        Tải tệp .sql
                                    </Button>
                                    {selectedEngineIds.length > 1 && (
                                        <Button
                                            size="small"
                                            color="inherit"
                                            startIcon={<ContentCopyOutlined sx={{fontSize: 15}} />}
                                            onClick={handleCopySqlToOtherEngines}
                                        >
                                            Áp dụng cho tất cả
                                        </Button>
                                    )}
                                </Stack>
                            </Stack>

                            <Stack spacing={3} sx={{p: {xs: 2.5, sm: 3}}}>
                                <Box>
                                    <Stack
                                        direction="row"
                                        sx={{justifyContent: "space-between", alignItems: "center", mb: 1}}
                                    >
                                        <Typography variant="body2" sx={{fontWeight: 600}}>
                                            SQL khởi tạo bảng &amp; dữ liệu (lưu trên MinIO)
                                        </Typography>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            Dung lượng: {formatSqlSize(currentDraft.initSql)} / tối đa 5 MB
                                        </Typography>
                                    </Stack>
                                    <Box
                                        sx={{
                                            border: "1px solid",
                                            borderColor: "divider",
                                            borderRadius: 1.5,
                                            overflow: "hidden"
                                        }}
                                    >
                                        <MonacoCodeEditor
                                            key={`init-${currentEngineId}`}
                                            language="sql"
                                            height={380}
                                            fontSize={13}
                                            value={currentDraft.initSql}
                                            onChange={(val) => updateEngineField(currentEngineId, "initSql", val)}
                                        />
                                    </Box>
                                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.75}}>
                                        Để trống nếu muốn khởi tạo database trống cho hệ quản trị này.
                                    </Typography>
                                </Box>

                                <Box>
                                    <Typography variant="body2" sx={{fontWeight: 600, mb: 1}}>
                                        Truy vấn mẫu mở sẵn trong trình soạn thảo
                                    </Typography>
                                    <Box
                                        sx={{
                                            border: "1px solid",
                                            borderColor: "divider",
                                            borderRadius: 1.5,
                                            overflow: "hidden"
                                        }}
                                    >
                                        <MonacoCodeEditor
                                            key={`example-${currentEngineId}`}
                                            language="sql"
                                            height={180}
                                            fontSize={13}
                                            value={currentDraft.exampleSql}
                                            onChange={(val) => updateEngineField(currentEngineId, "exampleSql", val)}
                                        />
                                    </Box>
                                </Box>
                            </Stack>
                        </>
                    )}
                </Paper>
            </Stack>
        </Box>
    );
};

export const PlaygroundDatasetEditorPage = () => {
    const {key: rawKey} = useParams();
    const datasetKey = rawKey ? decodeURIComponent(rawKey) : null;
    const isEdit = Boolean(datasetKey);

    useDocumentTitle(isEdit ? `Chỉnh sửa ${datasetKey}` : "Thêm dữ liệu mẫu");

    const {data: catalog, isPending: isCatalogPending} = useQuery({
        queryKey: ["playground-admin-datasets"],
        queryFn: getPlaygroundAdminDatasets,
        staleTime: 10000
    });

    const {
        data: detail,
        isPending: isDetailPending,
        isError: isDetailError,
        error: detailError
    } = useQuery({
        queryKey: ["playground-admin-dataset-detail", datasetKey],
        queryFn: () => getPlaygroundAdminDatasetDetail(datasetKey),
        enabled: isEdit,
        staleTime: 0
    });

    const engineList = useMemo(
        () => (catalog?.engines?.length ? catalog.engines : FALLBACK_ENGINES),
        [catalog]
    );

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "instant"});
    }, [datasetKey]);

    if (isCatalogPending || (isEdit && isDetailPending)) {
        return (
            <Box sx={{py: 10, display: "flex", justifyContent: "center"}}>
                <CircularProgress size={32} />
            </Box>
        );
    }

    if (isEdit && isDetailError) {
        const message = detailError?.response?.data?.detail || "Không thể tải thông tin dữ liệu mẫu.";
        return (
            <Box sx={{pb: 6}}>
                <Alert severity="error" sx={{borderRadius: 1.5}}>
                    {typeof message === "string" ? message : "Không thể tải thông tin dữ liệu mẫu."}
                </Alert>
            </Box>
        );
    }

    return (
        <DatasetEditorForm
            key={isEdit ? `edit-${datasetKey}-${detail?.updatedAt || ""}` : "create"}
            datasetKey={datasetKey}
            detail={isEdit ? detail : null}
            engineList={engineList}
        />
    );
};
