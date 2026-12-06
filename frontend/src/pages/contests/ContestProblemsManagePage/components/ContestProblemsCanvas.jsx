import {useState} from "react";
import {
    Box,
    Button,
    Chip,
    IconButton,
    Paper,
    Stack,
    TextField,
    Tooltip,
    Typography
} from "@mui/material";
import {
    AutoFixHighOutlined,
    DeleteOutlined,
    DragIndicatorOutlined,
    PlaylistAddCheckOutlined,
    TuneOutlined
} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemTopicDisplay} from "@utils/problem/problemHelpers.js";
import {LabelMacroDialog} from "./LabelMacroDialog.jsx";

export const ContestProblemsCanvas = ({
    rows = [],
    onUpdateRow = () => {},
    onRemoveRow = () => {},
    onReorder = () => {},
    onApplyLabelMacro = () => {},
    onEqualizePoints = () => {}
}) => {
    const [macroOpen, setMacroOpen] = useState(false);
    const [activeDragIndex, setActiveDragIndex] = useState(null);
    const [draggedIndex, setDraggedIndex] = useState(null);
    const [dragOverIndex, setDragOverIndex] = useState(null);

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1.5,
                    mb: 1.5,
                    flexShrink: 0
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <PlaylistAddCheckOutlined sx={{color: "primary.main", fontSize: 20}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Danh sách bài thi ({rows.length})
                    </Typography>
                </Box>

                {rows.length > 0 && (
                    <Stack direction="row" spacing={1}>
                        <Button
                            size="small"
                            variant="outlined"
                            color="inherit"
                            onClick={() => setMacroOpen(true)}
                            startIcon={<AutoFixHighOutlined sx={{fontSize: 16}} />}
                            sx={{
                                textTransform: "none",
                                fontWeight: 600,
                                borderRadius: 1.5,
                                fontSize: "0.75rem",
                                borderColor: "divider"
                            }}
                        >
                            Đánh nhãn
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            color="inherit"
                            onClick={() => onEqualizePoints(100)}
                            startIcon={<TuneOutlined sx={{fontSize: 16}} />}
                            sx={{
                                textTransform: "none",
                                fontWeight: 600,
                                borderRadius: 1.5,
                                fontSize: "0.75rem",
                                borderColor: "divider"
                            }}
                        >
                            Chia đều 100đ
                        </Button>
                    </Stack>
                )}
            </Box>

            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    pr: 0.5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.25,
                    "&::-webkit-scrollbar": {width: 5},
                    "&::-webkit-scrollbar-thumb": {bgcolor: "divider", borderRadius: 3}
                }}
            >
                {rows.length === 0 ? (
                    <Box
                        sx={{
                            py: 8,
                            textAlign: "center",
                            color: "text.secondary",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px dashed",
                            borderColor: "divider",
                            borderRadius: 2,
                            px: 3,
                            my: "auto"
                        }}
                    >
                        <PlaylistAddCheckOutlined sx={{fontSize: 48, mb: 1.5, opacity: 0.3}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 600, mb: 0.5, color: "text.primary"}}>
                            Chưa có bài thi nào trong đề thi
                        </Typography>
                        <Typography variant="body2" sx={{maxWidth: 380}}>
                            Nhấp vào nút <Typography component="span" sx={{fontWeight: 700, color: "primary.main"}}>+ Thêm</Typography> ở ngân hàng bài tập bên trái để đưa câu hỏi vào đề thi.
                        </Typography>
                    </Box>
                ) : (
                    rows.map((row, index) => {
                        const tagProps = getDifficultyTagProps(row.problem?.difficulty);
                        const topicDisplay = getProblemTopicDisplay(row.problem);
                        return (
                            <Box
                                key={row.tempId}
                                draggable={activeDragIndex === index}
                                onDragStart={(e) => {
                                    if (activeDragIndex !== index) {
                                        e.preventDefault();
                                        return;
                                    }
                                    setDraggedIndex(index);
                                    e.dataTransfer.effectAllowed = "move";
                                }}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    e.dataTransfer.dropEffect = "move";
                                    if (dragOverIndex !== index) setDragOverIndex(index);
                                }}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    if (draggedIndex !== null && draggedIndex !== index) {
                                        onReorder(draggedIndex, index);
                                    }
                                    setDraggedIndex(null);
                                    setDragOverIndex(null);
                                }}
                                onDragEnd={() => {
                                    setActiveDragIndex(null);
                                    setDraggedIndex(null);
                                    setDragOverIndex(null);
                                }}
                                sx={{
                                    p: 1.5,
                                    borderRadius: 1.75,
                                    border: "1px solid",
                                    borderColor: dragOverIndex === index ? "primary.main" : "divider",
                                    bgcolor: dragOverIndex === index ? "action.hover" : "background.default",
                                    opacity: draggedIndex === index ? 0.45 : 1,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: 2,
                                    transition: "all 0.15s ease",
                                    "&:hover": {borderColor: "text.secondary", bgcolor: "action.hover"}
                                }}
                            >
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexShrink: 0}}>
                                    <Tooltip title="Kéo thả để sắp xếp vị trí">
                                        <Box
                                            onMouseDown={() => setActiveDragIndex(index)}
                                            onMouseUp={() => setActiveDragIndex(null)}
                                            sx={{
                                                cursor: "grab",
                                                display: "flex",
                                                alignItems: "center",
                                                color: "text.secondary",
                                                "&:active": {cursor: "grabbing"},
                                                "&:hover": {color: "text.primary"}
                                            }}
                                        >
                                            <DragIndicatorOutlined sx={{fontSize: 20}} />
                                        </Box>
                                    </Tooltip>

                                    <Box
                                        sx={{
                                            width: 28,
                                            height: 28,
                                            borderRadius: 1,
                                            bgcolor: "action.hover",
                                            color: "text.secondary",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: 700,
                                            fontSize: "0.75rem",
                                            border: "1px solid",
                                            borderColor: "divider",
                                            flexShrink: 0
                                        }}
                                    >
                                        #{index + 1}
                                    </Box>
                                </Box>

                                <Box sx={{minWidth: 0, flex: 1}}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            fontWeight: 700,
                                            color: "text.primary",
                                            fontSize: "0.875rem",
                                            mb: 0.5,
                                            lineHeight: 1.3
                                        }}
                                        noWrap
                                    >
                                        {row.problem?.title || "Bài tập chưa chọn"}
                                    </Typography>
                                    <Stack direction="row" spacing={0.75} alignItems="center" sx={{flexWrap: "wrap", gap: 0.5}}>
                                        <TagBadge color={tagProps.color} size="small">
                                            {tagProps.label}
                                        </TagBadge>
                                        {topicDisplay && (
                                            <Chip
                                                label={topicDisplay}
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    height: 20,
                                                    fontSize: "0.6875rem",
                                                    fontWeight: 500,
                                                    color: "text.secondary",
                                                    borderColor: "divider",
                                                    borderRadius: 1
                                                }}
                                            />
                                        )}
                                    </Stack>
                                </Box>

                                <Stack direction="row" spacing={1.5} alignItems="center" sx={{flexShrink: 0}}>
                                    <TextField
                                        label="Nhãn bài thi"
                                        size="small"
                                        value={row.label}
                                        onChange={(e) => onUpdateRow(row.tempId, "label", e.target.value)}
                                        placeholder="Ví dụ: Câu A, Bài 1..."
                                        sx={{
                                            width: 140,
                                            "& .MuiOutlinedInput-root": {borderRadius: 1.5}
                                        }}
                                        slotProps={{
                                            input: {sx: {fontWeight: 700, fontSize: "0.85rem"}}
                                        }}
                                    />

                                    <TextField
                                        label="Điểm"
                                        type="number"
                                        size="small"
                                        value={row.point ?? ""}
                                        onChange={(e) => {
                                            const raw = e.target.value;
                                            onUpdateRow(row.tempId, "point", raw === "" ? "" : Math.max(0, Number(raw)));
                                        }}
                                        onBlur={() => {
                                            if (row.point === "" || row.point == null) {
                                                onUpdateRow(row.tempId, "point", 0);
                                            }
                                        }}
                                        sx={{
                                            width: 80,
                                            "& .MuiOutlinedInput-root": {borderRadius: 1.5}
                                        }}
                                        slotProps={{
                                            input: {
                                                sx: {fontWeight: 700, fontSize: "0.85rem", textAlign: "center"}
                                            }
                                        }}
                                    />

                                    <Tooltip title="Gỡ khỏi đề thi">
                                        <IconButton
                                            color="error"
                                            size="small"
                                            onClick={() => onRemoveRow(row)}
                                            sx={{
                                                borderRadius: 1.5,
                                                p: 0.75,
                                                "&:hover": {bgcolor: "error.light", color: "error.contrastText"}
                                            }}
                                        >
                                            <DeleteOutlined fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </Stack>
                            </Box>
                        );
                    })
                )}
            </Box>

            <LabelMacroDialog
                open={macroOpen}
                onClose={() => setMacroOpen(false)}
                onApply={onApplyLabelMacro}
                problemCount={rows.length}
            />
        </Paper>
    );
};
