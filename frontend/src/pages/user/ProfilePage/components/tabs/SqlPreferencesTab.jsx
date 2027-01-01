import {useMemo, useState} from "react";
import {
    Box,
    Button,
    Card,
    Divider,
    FormControl,
    Grid,
    IconButton,
    MenuItem,
    Select,
    Stack,
    Switch,
    ToggleButton,
    ToggleButtonGroup,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    AddOutlined,
    AutoAwesomeOutlined,
    CheckCircleOutlined,
    CodeOutlined,
    DarkModeOutlined,
    LightModeOutlined,
    RemoveOutlined,
    RestartAltOutlined,
    SettingsBrightnessOutlined,
    StorageOutlined
} from "@mui/icons-material";
import {useQuery} from "@tanstack/react-query";
import mysqlIcon from "@assets/icons/db/mysql.svg";
import mssqlIcon from "@assets/icons/db/mssql.svg";
import postgresIcon from "@assets/icons/db/postgres.svg";
import sqliteIcon from "@assets/icons/db/sqlite.svg";
import {AI_QUERY_KEYS} from "@constants/aiConstants.js";
import {getModels} from "@services/aiService.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useThemePreference} from "@stores/useThemeStore.js";
import {
    DEFAULT_EDITOR_PREFERENCES,
    useUserPreferencesStore
} from "@stores/useUserPreferencesStore.js";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";

const SQL_ENGINE_OPTIONS = [
    {
        value: "MYSQL",
        label: "MySQL",
        scope: "Bài tập & Playground",
        icon: mysqlIcon
    },
    {
        value: "MSSQL",
        label: "SQL Server",
        scope: "Bài tập",
        icon: mssqlIcon
    },
    {
        value: "POSTGRES",
        label: "PostgreSQL",
        scope: "Playground",
        icon: postgresIcon
    },
    {
        value: "SQLITE",
        label: "SQLite",
        scope: "Playground",
        icon: sqliteIcon
    }
];

const SAMPLE_SQL_PREVIEW = `SELECT u.name, COUNT(s.id) AS solved_count
FROM users u
LEFT JOIN submissions s ON s.user_id = u.id
WHERE s.status = 'ACCEPTED'
GROUP BY u.id, u.name
ORDER BY solved_count DESC;`;

const EDITOR_TOGGLES = [
    {
        key: "autoUppercase",
        label: "Tự động viết hoa từ khóa SQL",
        description: "Tự động chuyển các từ khóa như SELECT, FROM, WHERE sang chữ hoa khi gõ."
    },
    {
        key: "autocomplete",
        label: "Gợi ý câu lệnh (Autocomplete)",
        description: "Hiển thị danh sách gợi ý từ khóa SQL trong quá trình viết truy vấn."
    },
    {
        key: "wordWrap",
        label: "Tự động xuống dòng (Word Wrap)",
        description: "Ngắt các dòng truy vấn dài vừa với khung nhìn thay vì phải cuộn ngang."
    },
    {
        key: "minimap",
        label: "Hiển thị Minimap",
        description: "Hiển thị bản đồ thu nhỏ của toàn bộ đoạn mã ở cạnh phải trình soạn thảo."
    }
];

const arePrefsEqual = (a, b) => {
    return (a.defaultSqlEngine || null) === (b.defaultSqlEngine || null)
        && (a.themeMode || "system") === (b.themeMode || "system")
        && (a.defaultAiModel || null) === (b.defaultAiModel || null)
        && a.editor.fontSize === b.editor.fontSize
        && a.editor.tabSize === b.editor.tabSize
        && a.editor.wordWrap === b.editor.wordWrap
        && a.editor.autoUppercase === b.editor.autoUppercase
        && a.editor.autocomplete === b.editor.autocomplete
        && a.editor.minimap === b.editor.minimap;
};

export const SqlPreferencesTab = () => {
    const {showSuccess, showError} = useAppSnackbar();
    const storedPrefs = useUserPreferencesStore((state) => state.preferences);
    const updatePreferences = useUserPreferencesStore((state) => state.updatePreferences);
    const currentThemePref = useThemePreference();

    const {data: aiModelsData} = useQuery({
        queryKey: [AI_QUERY_KEYS.MODELS],
        queryFn: getModels,
        retry: false,
        staleTime: 60_000
    });
    const aiModels = useMemo(() => (Array.isArray(aiModelsData) ? aiModelsData : []), [aiModelsData]);

    const baseline = useMemo(() => ({
        defaultSqlEngine: storedPrefs.defaultSqlEngine || null,
        editor: {...DEFAULT_EDITOR_PREFERENCES, ...storedPrefs.editor},
        themeMode: storedPrefs.themeMode || currentThemePref || "system",
        defaultAiModel: storedPrefs.defaultAiModel || null
    }), [storedPrefs, currentThemePref]);

    const [draftOverride, setDraftOverride] = useState(null);
    const [previewSql, setPreviewSql] = useState(SAMPLE_SQL_PREVIEW);
    const [isSaving, setIsSaving] = useState(false);

    const draft = draftOverride ?? baseline;
    const isDirty = !arePrefsEqual(draft, baseline);

    const setDraft = (updater) => {
        setDraftOverride((prev) => {
            const current = prev ?? baseline;
            return typeof updater === "function" ? updater(current) : updater;
        });
    };

    const updateEditorField = (key, value) => {
        setDraft((prev) => ({
            ...prev,
            editor: {
                ...prev.editor,
                [key]: value
            }
        }));
    };

    const handleResetEditorDefaults = () => {
        setDraft((prev) => ({
            ...prev,
            editor: {...DEFAULT_EDITOR_PREFERENCES}
        }));
    };

    const handleCancel = () => {
        setDraftOverride(null);
    };

    const handleSave = async () => {
        if (!isDirty || isSaving) return;
        setIsSaving(true);
        try {
            await updatePreferences({
                defaultSqlEngine: draft.defaultSqlEngine || "",
                editor: draft.editor,
                themeMode: draft.themeMode || "system",
                defaultAiModel: draft.defaultAiModel || ""
            });
            setDraftOverride(null);
            showSuccess("Đã lưu cấu hình SQL & trình soạn thảo!");
        } catch (err) {
            const message = err?.response?.data?.message || "Không thể lưu cấu hình. Vui lòng thử lại!";
            showError(message);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Stack spacing={2.5}>
            <Card
                elevation={0}
                sx={{
                    p: {xs: 2.5, sm: 3},
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: "space-between",
                        alignItems: {xs: "flex-start", sm: "center"},
                        gap: 1.5,
                        mb: 2.5
                    }}
                >
                    <Box>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <StorageOutlined sx={{color: "primary.main", fontSize: 22}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                                Database Engine mặc định
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            Tự động chọn engine này ở Bài tập và Playground nếu được hỗ trợ; nếu không sẽ dùng engine mặc định của bài.
                        </Typography>
                    </Box>

                    {draft.defaultSqlEngine && (
                        <Button
                            size="small"
                            variant="text"
                            onClick={() => setDraft((prev) => ({...prev, defaultSqlEngine: null}))}
                            sx={{
                                borderRadius: 1.25,
                                textTransform: "none",
                                fontWeight: 600,
                                color: "text.secondary",
                                flexShrink: 0
                            }}
                        >
                            Dùng mặc định hệ thống
                        </Button>
                    )}
                </Box>

                <Grid container spacing={1.5}>
                    {SQL_ENGINE_OPTIONS.map((engine) => {
                        const selected = draft.defaultSqlEngine === engine.value;
                        return (
                            <Grid key={engine.value} size={{xs: 6, sm: 3}}>
                                <Box
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => setDraft((prev) => ({
                                        ...prev,
                                        defaultSqlEngine: selected ? null : engine.value
                                    }))}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            setDraft((prev) => ({
                                                ...prev,
                                                defaultSqlEngine: selected ? null : engine.value
                                            }));
                                        }
                                    }}
                                    sx={(theme) => ({
                                        position: "relative",
                                        p: 2,
                                        borderRadius: 1.75,
                                        border: "1.5px solid",
                                        borderColor: selected ? "primary.main" : "divider",
                                        backgroundColor: selected
                                            ? alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.14 : 0.06)
                                            : "background.paper",
                                        cursor: "pointer",
                                        transition: "border-color 150ms ease, background-color 150ms ease",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        textAlign: "center",
                                        gap: 0.75,
                                        "&:hover": {
                                            borderColor: selected ? "primary.main" : "text.secondary"
                                        }
                                    })}
                                >
                                    {selected && (
                                        <CheckCircleOutlined
                                            sx={{
                                                position: "absolute",
                                                top: 8,
                                                right: 8,
                                                fontSize: 18,
                                                color: "primary.main"
                                            }}
                                        />
                                    )}
                                    <Box
                                        component="img"
                                        src={engine.icon}
                                        alt={engine.label}
                                        sx={{width: 32, height: 32, objectFit: "contain"}}
                                    />
                                    <Typography variant="body2" sx={{fontWeight: 700, color: "text.primary"}}>
                                        {engine.label}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary", lineHeight: 1.2}}>
                                        {engine.scope}
                                    </Typography>
                                </Box>
                            </Grid>
                        );
                    })}
                </Grid>
            </Card>

            <Card
                elevation={0}
                sx={{
                    p: {xs: 2.5, sm: 3},
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: "space-between",
                        alignItems: {xs: "flex-start", sm: "center"},
                        gap: 1.5,
                        mb: 2.5
                    }}
                >
                    <Box>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <CodeOutlined sx={{color: "primary.main", fontSize: 22}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                                Tùy chỉnh SQL Editor
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            Áp dụng đồng bộ cho trình soạn thảo SQL ở Bài tập, Kỳ thi và Playground.
                        </Typography>
                    </Box>

                    <Button
                        size="small"
                        variant="text"
                        startIcon={<RestartAltOutlined sx={{fontSize: 17}} />}
                        onClick={handleResetEditorDefaults}
                        sx={{
                            borderRadius: 1.25,
                            textTransform: "none",
                            fontWeight: 600,
                            color: "text.secondary",
                            flexShrink: 0
                        }}
                    >
                        Khôi phục mặc định
                    </Button>
                </Box>

                <Grid container spacing={2.5} sx={{mb: 2}}>
                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mb: 1}}>
                            Cỡ chữ (Font size)
                        </Typography>
                        <Box
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 1,
                                p: 0.5,
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider"
                            }}
                        >
                            <IconButton
                                size="small"
                                disabled={draft.editor.fontSize <= 10}
                                onClick={() => updateEditorField("fontSize", Math.max(10, draft.editor.fontSize - 1))}
                                aria-label="Giảm cỡ chữ"
                            >
                                <RemoveOutlined sx={{fontSize: 18}} />
                            </IconButton>
                            <Typography
                                variant="body2"
                                sx={{minWidth: 52, textAlign: "center", fontWeight: 700, fontFamily: '"JetBrains Mono", monospace'}}
                            >
                                {draft.editor.fontSize} px
                            </Typography>
                            <IconButton
                                size="small"
                                disabled={draft.editor.fontSize >= 28}
                                onClick={() => updateEditorField("fontSize", Math.min(28, draft.editor.fontSize + 1))}
                                aria-label="Tăng cỡ chữ"
                            >
                                <AddOutlined sx={{fontSize: 18}} />
                            </IconButton>
                        </Box>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mb: 1}}>
                            Độ rộng thụt lề (Tab size)
                        </Typography>
                        <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={draft.editor.tabSize}
                            onChange={(_, val) => {
                                if (val === 2 || val === 4) updateEditorField("tabSize", val);
                            }}
                        >
                            <ToggleButton value={2} sx={{px: 2, textTransform: "none", fontWeight: 600}}>
                                2 spaces
                            </ToggleButton>
                            <ToggleButton value={4} sx={{px: 2, textTransform: "none", fontWeight: 600}}>
                                4 spaces
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Grid>
                </Grid>

                <Divider sx={{my: 2}} />

                <Stack divider={<Divider flexItem />} spacing={0}>
                    {EDITOR_TOGGLES.map((item) => (
                        <Box
                            key={item.key}
                            sx={{
                                py: 1.5,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 2
                            }}
                        >
                            <Box>
                                <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                    {item.label}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    {item.description}
                                </Typography>
                            </Box>
                            <Switch
                                checked={Boolean(draft.editor[item.key])}
                                onChange={(e) => updateEditorField(item.key, e.target.checked)}
                            />
                        </Box>
                    ))}
                </Stack>

                <Box sx={{mt: 2.5}}>
                    <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", display: "block", mb: 1}}>
                        XEM TRƯỚC TRỰC TIẾP (BẠN CÓ THỂ GÕ THỬ)
                    </Typography>
                    <Box
                        sx={{
                            borderRadius: 1.5,
                            overflow: "hidden",
                            border: "1px solid",
                            borderColor: "divider"
                        }}
                    >
                        <MonacoCodeEditor
                            language="sql"
                            height={175}
                            value={previewSql}
                            onChange={setPreviewSql}
                            editorSettings={draft.editor}
                        />
                    </Box>
                </Box>
            </Card>

            <Card
                elevation={0}
                sx={{
                    p: {xs: 2.5, sm: 3},
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Box sx={{mb: 2.5}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <AutoAwesomeOutlined sx={{color: "primary.main", fontSize: 22}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                            Giao diện & Trợ lý AI
                        </Typography>
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Đồng bộ chế độ màu và mô hình AI ưa thích khi đăng nhập trên nhiều thiết bị.
                    </Typography>
                </Box>

                <Grid container spacing={2.5} alignItems="center">
                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mb: 1}}>
                            Chế độ hiển thị
                        </Typography>
                        <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={draft.themeMode || "system"}
                            onChange={(_, val) => {
                                if (val) setDraft((prev) => ({...prev, themeMode: val}));
                            }}
                        >
                            <ToggleButton value="light" sx={{px: 1.75, gap: 0.75, textTransform: "none", fontWeight: 600}}>
                                <LightModeOutlined sx={{fontSize: 16}} />
                                Sáng
                            </ToggleButton>
                            <ToggleButton value="dark" sx={{px: 1.75, gap: 0.75, textTransform: "none", fontWeight: 600}}>
                                <DarkModeOutlined sx={{fontSize: 16}} />
                                Tối
                            </ToggleButton>
                            <ToggleButton value="system" sx={{px: 1.75, gap: 0.75, textTransform: "none", fontWeight: 600}}>
                                <SettingsBrightnessOutlined sx={{fontSize: 16}} />
                                Hệ thống
                            </ToggleButton>
                        </ToggleButtonGroup>
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mb: 1}}>
                            Mô hình AI mặc định
                        </Typography>
                        <FormControl fullWidth size="small">
                            <Select
                                value={draft.defaultAiModel || ""}
                                displayEmpty
                                onChange={(e) => setDraft((prev) => ({
                                    ...prev,
                                    defaultAiModel: e.target.value || null
                                }))}
                                sx={{borderRadius: 1.5}}
                            >
                                <MenuItem value="">
                                    <em>Mặc định hệ thống</em>
                                </MenuItem>
                                {aiModels.map((model) => (
                                    <MenuItem key={model.id} value={model.id}>
                                        {model.name || model.display_name || model.id}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Card>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    gap: 1.25
                }}
            >
                <Button
                    type="button"
                    variant="text"
                    disabled={!isDirty || isSaving}
                    onClick={handleCancel}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        color: "text.secondary"
                    }}
                >
                    Hủy thay đổi
                </Button>
                <Button
                    type="button"
                    variant="contained"
                    disabled={!isDirty || isSaving}
                    onClick={handleSave}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2.75
                    }}
                >
                    {isSaving ? "Đang lưu..." : "Lưu cấu hình"}
                </Button>
            </Box>
        </Stack>
    );
};
