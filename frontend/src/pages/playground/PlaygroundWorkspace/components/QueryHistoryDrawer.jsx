import {useState} from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    Divider,
    Drawer,
    IconButton,
    InputAdornment,
    Paper,
    Stack,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    CheckCircleOutlined,
    Close,
    ContentCopyOutlined,
    ErrorOutlineOutlined,
    HistoryOutlined,
    HourglassEmptyOutlined,
    OpenInNewOutlined,
    ScheduleOutlined,
    SearchOffOutlined,
    SearchOutlined
} from "@mui/icons-material";
import {PLAYGROUND_HISTORY_FILTERS} from "@constants/playgroundConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {formatTime} from "@utils/date/dateHelpers.js";

const HistoryEntryCard = ({item, onCopy, onOpen}) => {
    const [expanded, setExpanded] = useState(false);
    const {sql, time, ms, pending, error} = item;

    const StateIcon = pending
        ? HourglassEmptyOutlined
        : error
            ? ErrorOutlineOutlined
            : CheckCircleOutlined;

    const stateColor = pending ? "primary.main" : error ? "error.main" : "success.main";
    const stateLabel = pending ? "Đang chạy" : error ? "Lỗi" : "Thành công";

    const isLong = sql.length > 210 || sql.split("\n", 5).length > 4;
    const preview = isLong && !expanded
        ? `${sql.split("\n", 4).join("\n").slice(0, 210).trimEnd()}…`
        : sql;

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 1.75,
                borderRadius: 1.5,
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Stack direction="row" spacing={1} sx={{alignItems: "center", fontVariantNumeric: "tabular-nums"}}>
                <Stack direction="row" spacing={0.5} sx={{alignItems: "center", color: stateColor}}>
                    <StateIcon sx={{fontSize: 16}} />
                    <Typography variant="caption" sx={{fontWeight: 700, color: "inherit"}}>
                        {stateLabel}
                    </Typography>
                </Stack>

                {ms != null && (
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {ms} ms
                    </Typography>
                )}

                <Box sx={{flex: 1}} />

                <Stack direction="row" spacing={0.5} sx={{alignItems: "center", color: "text.secondary"}}>
                    <ScheduleOutlined sx={{fontSize: 14}} />
                    <Typography variant="caption" sx={{color: "inherit"}}>
                        {formatTime(time)}
                    </Typography>
                </Stack>
            </Stack>

            <Box
                component="pre"
                sx={{
                    my: 1.25,
                    p: 1.25,
                    borderRadius: 1,
                    backgroundColor: "action.hover",
                    color: "text.primary",
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: "0.8rem",
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    maxHeight: "34vh",
                    overflowY: "auto",
                    tabSize: 2
                }}
            >
                {preview}
            </Box>

            {error && (
                <Alert severity="error" sx={{mb: 1.25, py: 0.25, borderRadius: 1, fontSize: "0.75rem"}}>
                    {error}
                </Alert>
            )}

            <Divider sx={{mb: 1}} />

            <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                {isLong && (
                    <Button size="small" onClick={() => setExpanded((prev) => !prev)} sx={{px: 0.75}}>
                        {expanded ? "Thu gọn" : "Xem đầy đủ"}
                    </Button>
                )}
                <Box sx={{flex: 1}} />
                <Tooltip title="Sao chép SQL">
                    <IconButton size="small" onClick={() => onCopy(sql)}>
                        <ContentCopyOutlined sx={{fontSize: 16}} />
                    </IconButton>
                </Tooltip>
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<OpenInNewOutlined sx={{fontSize: 15}} />}
                    onClick={() => onOpen(sql)}
                >
                    Mở tab mới
                </Button>
            </Stack>
        </Paper>
    );
};

export const QueryHistoryDrawer = ({items, onOpen}) => {
    const [open, setOpen] = useState(false);
    const [term, setTerm] = useState("");
    const [filter, setFilter] = useState("all");
    const {showSuccess, showWarning} = useAppSnackbar();

    const query = term.trim().toLowerCase();
    const visibleItems = items.filter((item) => {
        if (filter === "success" && (item.pending || item.error)) return false;
        if (filter === "error" && (item.pending || !item.error)) return false;
        return item.sql.toLowerCase().includes(query);
    });

    const handleClose = () => {
        setOpen(false);
        setTerm("");
        setFilter("all");
    };

    const handleCopySql = async (sql) => {
        try {
            await navigator.clipboard.writeText(sql);
            showSuccess("Đã sao chép SQL");
        } catch {
            showWarning("Không thể sao chép. Hãy chọn văn bản và sao chép thủ công.");
        }
    };

    return (
        <>
            <Button
                size="small"
                color="inherit"
                startIcon={<HistoryOutlined sx={{fontSize: 17}} />}
                onClick={() => setOpen(true)}
                sx={{color: "text.secondary"}}
            >
                <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                    Lịch sử
                </Box>
                {items.length > 0 && (
                    <Chip
                        size="small"
                        label={items.length}
                        sx={(theme) => ({
                            ml: 0.75,
                            height: 20,
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            backgroundColor: alpha(theme.palette.primary.main, 0.12),
                            color: "primary.main"
                        })}
                    />
                )}
            </Button>

            <Drawer
                open={open}
                anchor="right"
                onClose={handleClose}
                slotProps={{
                    paper: {
                        "aria-label": "Lịch sử truy vấn",
                        sx: {
                            width: {xs: "100vw", sm: 460},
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
                        p: 2.5,
                        pb: 2,
                        backgroundColor: "background.paper",
                        borderBottom: "1px solid",
                        borderColor: "divider"
                    }}
                >
                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                        <Box
                            sx={(theme) => ({
                                width: 40,
                                height: 40,
                                borderRadius: 1.5,
                                display: "grid",
                                placeItems: "center",
                                backgroundColor: alpha(theme.palette.primary.main, 0.12),
                                color: "primary.main",
                                flexShrink: 0
                            })}
                        >
                            <HistoryOutlined fontSize="small" />
                        </Box>
                        <Box sx={{minWidth: 0, flex: 1}}>
                            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                                Lịch sử truy vấn
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Tối đa 15 truy vấn gần nhất · Xóa khi tải lại trang
                            </Typography>
                        </Box>
                        <IconButton size="small" title="Đóng lịch sử" onClick={handleClose}>
                            <Close fontSize="small" />
                        </IconButton>
                    </Stack>

                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Tìm theo câu SQL, tên bảng hoặc cột…"
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        sx={{mt: 2, mb: 1.5}}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                    </InputAdornment>
                                ),
                                endAdornment: term ? (
                                    <InputAdornment position="end">
                                        <IconButton size="small" onClick={() => setTerm("")}>
                                            <Close sx={{fontSize: 16}} />
                                        </IconButton>
                                    </InputAdornment>
                                ) : null
                            }
                        }}
                    />

                    <Stack direction="row" spacing={1}>
                        {PLAYGROUND_HISTORY_FILTERS.map((option) => (
                            <Chip
                                key={option.value}
                                label={option.label}
                                size="small"
                                clickable
                                color={filter === option.value ? "primary" : "default"}
                                variant={filter === option.value ? "filled" : "outlined"}
                                onClick={() => setFilter(option.value)}
                            />
                        ))}
                    </Stack>
                </Box>

                {visibleItems.length > 0 ? (
                    <Stack spacing={1.5} sx={{p: 2, overflowY: "auto", flex: 1}}>
                        {visibleItems.map((item) => (
                            <HistoryEntryCard
                                key={item.time}
                                item={item}
                                onCopy={handleCopySql}
                                onOpen={(sqlText) => {
                                    onOpen(sqlText);
                                    handleClose();
                                }}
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
                            <SearchOffOutlined sx={{fontSize: 36, opacity: 0.7}} />
                        ) : (
                            <HistoryOutlined sx={{fontSize: 36, opacity: 0.7}} />
                        )}
                        <Typography variant="subtitle2" sx={{fontWeight: 700, color: "text.primary"}}>
                            {items.length > 0 ? "Không tìm thấy truy vấn" : "Chưa có truy vấn"}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            {items.length > 0 ? "Thử từ khóa hoặc bộ lọc khác." : "Chạy SQL để xem lịch sử tại đây."}
                        </Typography>
                    </Stack>
                )}
            </Drawer>
        </>
    );
};
