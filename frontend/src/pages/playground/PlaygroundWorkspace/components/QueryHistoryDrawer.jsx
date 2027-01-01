import {useState} from "react";
import {
    Box,
    Button,
    ButtonBase,
    Drawer,
    IconButton,
    InputBase,
    Paper,
    Stack,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    CheckCircleOutlined,
    Close,
    ErrorOutlineOutlined,
    HistoryOutlined,
    HourglassEmptyOutlined,
    OpenInNewOutlined,
    ScheduleOutlined,
    SearchOffOutlined,
    SearchOutlined
} from "@mui/icons-material";
import {CopyIcon} from "@animateicons/react/lucide/copy-icon";
import {HistoryIcon} from "@animateicons/react/lucide/history-icon";
import {PLAYGROUND_HISTORY_FILTERS} from "@constants/playgroundConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {formatTime} from "@utils/date/dateHelpers.js";
import {HoverAnimatedButton, HoverAnimatedIconButton} from "./HoverAnimatedButton.jsx";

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
                px: {xs: 1.5, sm: 2},
                pt: {xs: 1.5, sm: 1.75},
                pb: 1.25,
                borderRadius: 2.5,
                backgroundColor: "background.paper",
                backgroundImage: "none",
                color: "text.secondary",
                fontSize: "0.75rem",
                fontVariantNumeric: "tabular-nums"
            }}
        >
            <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                <Stack direction="row" spacing={0.625} sx={{alignItems: "center", color: stateColor}}>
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

                <Stack direction="row" spacing={0.5} sx={{alignItems: "center", ml: "auto", color: "text.secondary"}}>
                    <ScheduleOutlined sx={{fontSize: 15}} />
                    <Typography variant="caption" sx={{color: "inherit"}}>
                        {formatTime(time)}
                    </Typography>
                </Stack>
            </Stack>

            <Box
                component="pre"
                sx={{
                    my: 1.75,
                    color: "text.primary",
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: "0.8125rem",
                    lineHeight: 1.65,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    maxHeight: "38vh",
                    overflowY: "auto",
                    tabSize: 2
                }}
            >
                {preview}
            </Box>

            {error && (
                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        mt: -0.5,
                        mb: 1.5,
                        color: "error.main",
                        overflowWrap: "anywhere",
                        lineHeight: 1.5
                    }}
                >
                    {error}
                </Typography>
            )}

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
                        sx={{
                            minHeight: 28,
                            px: 0.75,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "text.secondary",
                            "&:hover": {color: "primary.main"}
                        }}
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
            <HoverAnimatedButton
                size="small"
                color="inherit"
                icon={HistoryIcon}
                iconSize={16}
                onClick={() => setOpen(true)}
                sx={{color: "text.secondary"}}
            >
                <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                    Lịch sử
                </Box>
                {items.length > 0 && (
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
                        {items.length}
                    </Box>
                )}
            </HoverAnimatedButton>

            <Drawer
                open={open}
                anchor="right"
                onClose={handleClose}
                slotProps={{
                    backdrop: {
                        sx: {backgroundColor: "rgba(12, 24, 48, 0.28)"}
                    },
                    paper: {
                        "aria-label": "Lịch sử truy vấn",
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
                            <HistoryOutlined />
                        </Box>
                        <Box sx={{minWidth: 0, flex: 1}}>
                            <Typography
                                variant="h6"
                                sx={{fontSize: "1.15rem", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25}}
                            >
                                Lịch sử truy vấn
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>
                                Tối đa 15 truy vấn gần nhất · Xóa khi tải lại trang
                            </Typography>
                        </Box>
                        <IconButton title="Đóng lịch sử" onClick={handleClose} sx={{color: "text.secondary"}}>
                            <Close fontSize="small" />
                        </IconButton>
                    </Stack>

                    <Box
                        sx={(theme) => ({
                            height: 40,
                            mt: 2.5,
                            mb: 1.75,
                            px: 1.25,
                            borderRadius: 2,
                            backgroundColor: "background.default",
                            border: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            color: "text.secondary",
                            transition: "border-color 0.15s ease",
                            "&:focus-within": {
                                borderColor: theme.palette.primary.main
                            }
                        })}
                    >
                        <SearchOutlined sx={{fontSize: 19, color: "text.secondary", flexShrink: 0}} />
                        <InputBase
                            fullWidth
                            inputProps={{"aria-label": "Tìm truy vấn"}}
                            placeholder="Tìm theo câu SQL, tên bảng hoặc cột…"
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

                    <Stack direction="row" spacing={0.75}>
                        {PLAYGROUND_HISTORY_FILTERS.map((option) => {
                            const isSelected = filter === option.value;
                            return (
                                <ButtonBase
                                    key={option.value}
                                    aria-pressed={isSelected}
                                    onClick={() => setFilter(option.value)}
                                    sx={(theme) => ({
                                        px: 1.25,
                                        py: 0.75,
                                        borderRadius: 1.75,
                                        fontSize: "0.8125rem",
                                        fontWeight: 600,
                                        color: isSelected ? "primary.main" : "text.secondary",
                                        backgroundColor: isSelected
                                            ? alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.18 : 0.1)
                                            : "transparent",
                                        transition: "background-color 0.15s ease, color 0.15s ease",
                                        "&:hover": {
                                            color: "primary.main",
                                            backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.18 : 0.1)
                                        }
                                    })}
                                >
                                    {option.label}
                                </ButtonBase>
                            );
                        })}
                    </Stack>
                </Box>

                {visibleItems.length > 0 ? (
                    <Stack spacing={1.5} sx={{p: {xs: 1.25, sm: 2}, overflowY: "auto", flex: 1}}>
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
                            <SearchOffOutlined sx={{fontSize: 40, color: "text.secondary"}} />
                        ) : (
                            <HistoryOutlined sx={{fontSize: 40, color: "text.secondary"}} />
                        )}
                        <Typography variant="subtitle2" sx={{fontWeight: 700, color: "text.primary", pt: 0.5}}>
                            {items.length > 0 ? "Không tìm thấy truy vấn" : "Chưa có truy vấn"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {items.length > 0 ? "Thử từ khóa hoặc bộ lọc khác." : "Chạy SQL để xem lịch sử tại đây."}
                        </Typography>
                    </Stack>
                )}
            </Drawer>
        </>
    );
};
