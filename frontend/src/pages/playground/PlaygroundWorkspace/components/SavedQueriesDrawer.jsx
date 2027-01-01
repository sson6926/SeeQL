import {useState} from "react";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    ButtonBase,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Drawer,
    FormControlLabel,
    IconButton,
    InputBase,
    Paper,
    Stack,
    Switch,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    BookmarkBorderOutlined,
    BookmarkOutlined,
    Close,
    OpenInNewOutlined,
    PushPin,
    SearchOffOutlined,
    SearchOutlined
} from "@mui/icons-material";
import {BookmarkIcon} from "@animateicons/react/lucide/bookmark-icon";
import {BookmarkPlusIcon} from "@animateicons/react/lucide/bookmark-plus-icon";
import {CopyIcon} from "@animateicons/react/lucide/copy-icon";
import {PencilIcon} from "@animateicons/react/lucide/pencil-icon";
import {PinIcon} from "@animateicons/react/lucide/pin-icon";
import {Trash2Icon} from "@animateicons/react/lucide/trash-2-icon";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {
    createPlaygroundSavedQuery,
    deletePlaygroundSavedQuery,
    getPlaygroundSavedQueries,
    updatePlaygroundSavedQuery
} from "@services/playgroundService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {HoverAnimatedButton, HoverAnimatedIconButton} from "./HoverAnimatedButton.jsx";

const QUERY_KEY = ["playground-saved-queries"];

const SaveQueryDialog = ({open, initialItem, defaultSql, engineId, datasetKey, onClose, onSaved}) => {
    const isEdit = Boolean(initialItem?.id);
    const [title, setTitle] = useState(initialItem?.title || "");
    const [description, setDescription] = useState(initialItem?.description || "");
    const [sqlContent, setSqlContent] = useState(initialItem?.sqlContent ?? defaultSql ?? "");
    const [isPinned, setIsPinned] = useState(Boolean(initialItem?.isPinned));
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const {showSuccess} = useAppSnackbar();

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!title.trim() || !sqlContent.trim()) return;
        setIsSaving(true);
        setErrorMessage("");
        try {
            const payload = {
                title: title.trim(),
                description: description.trim(),
                engineId: isEdit ? (initialItem.engineId ?? null) : (engineId || null),
                datasetKey: isEdit ? (initialItem.datasetKey ?? null) : (datasetKey || null),
                sqlContent,
                isPinned
            };
            if (isEdit) {
                await updatePlaygroundSavedQuery(initialItem.id, payload);
                showSuccess("Đã cập nhật truy vấn.");
            } else {
                await createPlaygroundSavedQuery(payload);
                showSuccess("Đã lưu truy vấn.");
            }
            onSaved();
            onClose();
        } catch (err) {
            const detail = err.response?.data?.detail;
            setErrorMessage(typeof detail === "string" ? detail : "Không thể lưu truy vấn.");
            setIsSaving(false);
        }
    };

    return (
        <Dialog
            open={open}
            fullWidth
            maxWidth="sm"
            onClose={() => !isSaving && onClose()}
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit,
                    sx: {
                        borderRadius: 2.5,
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle sx={{fontWeight: 700, fontSize: "1.1rem", p: 0, mb: 2}}>
                {isEdit ? "Chỉnh sửa truy vấn đã lưu" : "Lưu truy vấn SQL"}
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 2.5}}>
                <Stack spacing={2} sx={{mt: 0.75}}>
                    <TextField
                        fullWidth
                        required
                        size="small"
                        label="Tiêu đề"
                        placeholder="vd: Top khách hàng theo doanh thu"
                        value={title}
                        onChange={(e) => setTitle(e.target.value.slice(0, 120))}
                        autoFocus
                    />
                    <TextField
                        fullWidth
                        size="small"
                        label="Mô tả ngắn (tùy chọn)"
                        value={description}
                        onChange={(e) => setDescription(e.target.value.slice(0, 255))}
                    />
                    <TextField
                        fullWidth
                        required
                        multiline
                        minRows={5}
                        maxRows={12}
                        label="Nội dung SQL"
                        value={sqlContent}
                        onChange={(e) => setSqlContent(e.target.value)}
                        slotProps={{
                            input: {
                                sx: {
                                    fontFamily: '"JetBrains Mono", monospace',
                                    fontSize: "0.8125rem",
                                    lineHeight: 1.6
                                }
                            }
                        }}
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                size="small"
                                checked={isPinned}
                                onChange={(e) => setIsPinned(e.target.checked)}
                            />
                        }
                        label="Ghim lên đầu danh sách"
                    />
                    {errorMessage && (
                        <Alert severity="error" sx={{borderRadius: 1.5}}>
                            {errorMessage}
                        </Alert>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1}}>
                <Button onClick={onClose} disabled={isSaving} sx={{color: "text.secondary"}}>
                    Hủy
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    disabled={isSaving || !title.trim() || !sqlContent.trim()}
                >
                    {isSaving ? "Đang lưu…" : isEdit ? "Lưu thay đổi" : "Lưu truy vấn"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

const SavedQueryCard = ({item, onCopy, onOpen, onTogglePin, onEdit, onDelete}) => {
    const [expanded, setExpanded] = useState(false);
    const sql = item.sqlContent || "";
    const isLong = sql.length > 210 || sql.split("\n", 5).length > 4;
    const preview = isLong && !expanded
        ? `${sql.split("\n", 4).join("\n").slice(0, 210).trimEnd()}…`
        : sql;

    return (
        <Paper
            variant="outlined"
            sx={{
                px: {xs: 1.5, sm: 2},
                pt: {xs: 1.5, sm: 1.75},
                pb: 1.25,
                borderRadius: 2.5,
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Stack direction="row" spacing={1} sx={{alignItems: "flex-start"}}>
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Stack direction="row" spacing={0.75} sx={{alignItems: "center", flexWrap: "wrap"}}>
                        {item.isPinned && <PushPin sx={{fontSize: 14, color: "primary.main"}} />}
                        <Typography variant="subtitle2" sx={{fontWeight: 700}} noWrap>
                            {item.title}
                        </Typography>
                    </Stack>
                    {item.description && (
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>
                            {item.description}
                        </Typography>
                    )}
                </Box>

                <Stack direction="row" spacing={0.25} sx={{flexShrink: 0}}>
                    <Tooltip title={item.isPinned ? "Bỏ ghim" : "Ghim"}>
                        <HoverAnimatedIconButton
                            size="small"
                            icon={PinIcon}
                            iconSize={15}
                            onClick={() => onTogglePin(item)}
                            sx={{color: item.isPinned ? "primary.main" : "text.secondary"}}
                        />
                    </Tooltip>
                    <Tooltip title="Sửa">
                        <HoverAnimatedIconButton
                            size="small"
                            icon={PencilIcon}
                            iconSize={15}
                            onClick={() => onEdit(item)}
                            sx={{color: "text.secondary"}}
                        />
                    </Tooltip>
                    <Tooltip title="Xóa">
                        <HoverAnimatedIconButton
                            size="small"
                            color="error"
                            icon={Trash2Icon}
                            iconSize={15}
                            onClick={() => onDelete(item)}
                        />
                    </Tooltip>
                </Stack>
            </Stack>

            <Stack direction="row" spacing={0.75} sx={{alignItems: "center", flexWrap: "wrap", mt: 1}}>
                {item.engineId && (
                    <Chip size="small" label={item.engineId} variant="outlined" sx={{height: 20, fontSize: "0.7rem"}} />
                )}
                {item.datasetKey && (
                    <Chip size="small" label={item.datasetKey} variant="outlined" sx={{height: 20, fontSize: "0.7rem"}} />
                )}
                <Typography variant="caption" sx={{color: "text.secondary", ml: "auto", fontSize: "0.7rem"}}>
                    {formatDateTime(item.updatedAt)}
                </Typography>
            </Stack>

            <Box
                component="pre"
                sx={{
                    my: 1.5,
                    color: "text.primary",
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: "0.8125rem",
                    lineHeight: 1.65,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    maxHeight: "34vh",
                    overflowY: "auto",
                    tabSize: 2
                }}
            >
                {preview}
            </Box>

            <Stack
                direction="row"
                spacing={0.75}
                sx={{
                    alignItems: "center",
                    borderTop: "1px solid",
                    borderColor: "divider",
                    pt: 1
                }}
            >
                {isLong && (
                    <Button
                        size="small"
                        color="inherit"
                        onClick={() => setExpanded((prev) => !prev)}
                        sx={{minHeight: 28, px: 0.75, fontSize: "0.75rem", fontWeight: 600, color: "text.secondary"}}
                    >
                        {expanded ? "Thu gọn" : "Xem đầy đủ"}
                    </Button>
                )}

                <Tooltip title="Sao chép SQL">
                    <HoverAnimatedIconButton
                        size="small"
                        icon={CopyIcon}
                        iconSize={15}
                        onClick={() => onCopy(sql)}
                        sx={{ml: "auto", color: "text.secondary"}}
                    />
                </Tooltip>

                <Button
                    size="small"
                    startIcon={<OpenInNewOutlined sx={{fontSize: 15}} />}
                    onClick={() => onOpen(sql)}
                    sx={(theme) => ({
                        minHeight: 30,
                        px: 1.25,
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        color: "primary.main",
                        backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.16 : 0.1),
                        "&:hover": {
                            backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.24 : 0.18)
                        }
                    })}
                >
                    Mở tab mới
                </Button>
            </Stack>
        </Paper>
    );
};

export const SavedQueriesDrawer = ({currentSql, engineId, datasetKey, onOpen}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError, showWarning} = useAppSnackbar();
    const [open, setOpen] = useState(false);
    const [term, setTerm] = useState("");
    const [scope, setScope] = useState("all");
    const [dialogState, setDialogState] = useState(null);

    const {data, isPending} = useQuery({
        queryKey: QUERY_KEY,
        queryFn: () => getPlaygroundSavedQueries(),
        staleTime: 15000
    });

    const items = data?.items ?? [];
    const total = data?.total ?? items.length;
    const limit = data?.limit ?? 50;

    const keyword = term.trim().toLowerCase();
    const visibleItems = items.filter((item) => {
        if (scope === "dataset" && datasetKey && item.datasetKey !== datasetKey) return false;
        if (!keyword) return true;
        return [item.title, item.description, item.sqlContent]
            .join(" ")
            .toLowerCase()
            .includes(keyword);
    });

    const invalidate = () => {
        queryClient.invalidateQueries({queryKey: QUERY_KEY});
    };

    const handleCopy = async (sql) => {
        try {
            await navigator.clipboard.writeText(sql);
            showSuccess("Đã sao chép SQL");
        } catch {
            showWarning("Không thể sao chép. Hãy chọn văn bản và sao chép thủ công.");
        }
    };

    const handleTogglePin = async (item) => {
        try {
            await updatePlaygroundSavedQuery(item.id, {
                title: item.title,
                description: item.description,
                engineId: item.engineId,
                datasetKey: item.datasetKey,
                sqlContent: item.sqlContent,
                isPinned: !item.isPinned
            });
            invalidate();
        } catch (err) {
            showError(err.response?.data?.detail || "Không thể cập nhật trạng thái ghim.");
        }
    };

    const handleDelete = async (item) => {
        try {
            await deletePlaygroundSavedQuery(item.id);
            showSuccess(`Đã xóa "${item.title}".`);
            invalidate();
        } catch (err) {
            showError(err.response?.data?.detail || "Không thể xóa truy vấn.");
        }
    };

    return (
        <>
            <Tooltip title="Lưu truy vấn hiện tại">
                <span>
                    <HoverAnimatedButton
                        size="small"
                        color="inherit"
                        disabled={!currentSql?.trim()}
                        icon={BookmarkPlusIcon}
                        iconSize={16}
                        onClick={() => setDialogState({mode: "create"})}
                        sx={{color: "text.secondary"}}
                    >
                        <Box component="span" sx={{display: {xs: "none", md: "inline"}}}>
                            Lưu SQL
                        </Box>
                    </HoverAnimatedButton>
                </span>
            </Tooltip>

            <Tooltip title="Truy vấn đã lưu">
                <HoverAnimatedButton
                    size="small"
                    color="inherit"
                    icon={BookmarkIcon}
                    iconSize={16}
                    onClick={() => setOpen(true)}
                    sx={{color: "text.secondary"}}
                >
                    <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                        Đã lưu
                    </Box>
                    {total > 0 && (
                        <Box
                            component="span"
                            sx={(theme) => ({
                                ml: 0.75,
                                px: 0.75,
                                py: "1px",
                                borderRadius: 1,
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                lineHeight: 1.5,
                                backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.18 : 0.1),
                                color: "primary.main"
                            })}
                        >
                            {total}
                        </Box>
                    )}
                </HoverAnimatedButton>
            </Tooltip>

            <Drawer
                open={open}
                anchor="right"
                onClose={() => setOpen(false)}
                slotProps={{
                    backdrop: {
                        sx: {backgroundColor: "rgba(12, 24, 48, 0.28)"}
                    },
                    paper: {
                        "aria-label": "Truy vấn đã lưu",
                        sx: {
                            width: {xs: "100vw", sm: 470},
                            backgroundColor: "background.default",
                            backgroundImage: "none",
                            display: "flex",
                            flexDirection: "column"
                        }
                    }
                }}
            >
                <Box
                    sx={{
                        px: {xs: 2, sm: 2.75},
                        pt: {xs: 2.25, sm: 3},
                        pb: 2,
                        backgroundColor: "background.paper",
                        borderBottom: "1px solid",
                        borderColor: "divider"
                    }}
                >
                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                        <Box
                            sx={(theme) => ({
                                width: 42,
                                height: 42,
                                borderRadius: 2.5,
                                display: "grid",
                                placeItems: "center",
                                backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.18 : 0.1),
                                color: "primary.main",
                                flexShrink: 0
                            })}
                        >
                            <BookmarkOutlined />
                        </Box>
                        <Box sx={{minWidth: 0, flex: 1}}>
                            <Typography
                                variant="h6"
                                sx={{fontSize: "1.15rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25}}
                            >
                                Truy vấn đã lưu
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>
                                Đã lưu {total}/{limit} truy vấn cá nhân
                            </Typography>
                        </Box>
                        <IconButton title="Đóng" onClick={() => setOpen(false)} sx={{color: "text.secondary"}}>
                            <Close fontSize="small" />
                        </IconButton>
                    </Stack>

                    <Box
                        sx={(theme) => ({
                            height: 40,
                            mt: 2.25,
                            mb: 1.5,
                            px: 1.25,
                            borderRadius: 2,
                            backgroundColor: "background.default",
                            border: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            "&:focus-within": {
                                borderColor: theme.palette.primary.main
                            }
                        })}
                    >
                        <SearchOutlined sx={{fontSize: 19, color: "text.secondary", flexShrink: 0}} />
                        <InputBase
                            fullWidth
                            inputProps={{"aria-label": "Tìm truy vấn đã lưu"}}
                            placeholder="Tìm theo tiêu đề, mô tả hoặc SQL…"
                            value={term}
                            onChange={(e) => setTerm(e.target.value)}
                            sx={{fontSize: "0.8125rem", color: "text.primary"}}
                        />
                        {term && (
                            <IconButton size="small" title="Xóa tìm kiếm" onClick={() => setTerm("")}>
                                <Close sx={{fontSize: 16}} />
                            </IconButton>
                        )}
                    </Box>

                    <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                        {[
                            {value: "all", label: "Tất cả"},
                            ...(datasetKey ? [{value: "dataset", label: `Dataset: ${datasetKey}`}] : [])
                        ].map((option) => {
                            const isSelected = scope === option.value;
                            return (
                                <ButtonBase
                                    key={option.value}
                                    aria-pressed={isSelected}
                                    onClick={() => setScope(option.value)}
                                    sx={(theme) => ({
                                        px: 1.25,
                                        py: 0.75,
                                        borderRadius: 1.75,
                                        fontSize: "0.8125rem",
                                        fontWeight: 600,
                                        color: isSelected ? "primary.main" : "text.secondary",
                                        backgroundColor: isSelected
                                            ? alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.18 : 0.1)
                                            : "transparent"
                                    })}
                                >
                                    {option.label}
                                </ButtonBase>
                            );
                        })}

                        <Button
                            size="small"
                            variant="outlined"
                            disabled={!currentSql?.trim()}
                            onClick={() => setDialogState({mode: "create"})}
                            sx={{ml: "auto", fontSize: "0.75rem"}}
                        >
                            + Lưu tab hiện tại
                        </Button>
                    </Stack>
                </Box>

                {isPending ? (
                    <Stack sx={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                        <CircularProgress size={26} />
                    </Stack>
                ) : visibleItems.length > 0 ? (
                    <Stack spacing={1.5} sx={{p: {xs: 1.25, sm: 2}, overflowY: "auto", flex: 1}}>
                        {visibleItems.map((item) => (
                            <SavedQueryCard
                                key={item.id}
                                item={item}
                                onCopy={handleCopy}
                                onOpen={(sqlText) => {
                                    onOpen(sqlText);
                                    setOpen(false);
                                }}
                                onTogglePin={handleTogglePin}
                                onEdit={(target) => setDialogState({mode: "edit", item: target})}
                                onDelete={handleDelete}
                            />
                        ))}
                    </Stack>
                ) : (
                    <Stack
                        spacing={1}
                        sx={{
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "center",
                            p: 4,
                            textAlign: "center",
                            color: "text.secondary"
                        }}
                    >
                        {items.length > 0 ? (
                            <SearchOffOutlined sx={{fontSize: 40, color: "text.secondary"}} />
                        ) : (
                            <BookmarkBorderOutlined sx={{fontSize: 40, color: "text.secondary"}} />
                        )}
                        <Typography variant="subtitle2" sx={{fontWeight: 700, color: "text.primary", pt: 0.5}}>
                            {items.length > 0 ? "Không tìm thấy truy vấn" : "Chưa có truy vấn đã lưu"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {items.length > 0
                                ? "Thử từ khóa hoặc bộ lọc khác."
                                : "Bấm \"Lưu SQL\" để lưu lại câu truy vấn hay dùng cho các phiên sau."}
                        </Typography>
                    </Stack>
                )}
            </Drawer>

            {dialogState && (
                <SaveQueryDialog
                    open
                    initialItem={dialogState.item}
                    defaultSql={currentSql}
                    engineId={engineId}
                    datasetKey={datasetKey}
                    onClose={() => setDialogState(null)}
                    onSaved={invalidate}
                />
            )}
        </>
    );
};
