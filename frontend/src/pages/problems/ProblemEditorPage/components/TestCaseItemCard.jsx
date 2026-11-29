import {Box, Checkbox, FormControlLabel, Typography} from "@mui/material";
import {DeleteOutlined, VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {ShortcutTooltip} from "@ui/tooltip/ShortcutTooltip.jsx";
import {FormInput} from "@ui/form/FormInput.jsx";
import {TestCaseTableDataBuilder} from "./TestCaseTableDataBuilder.jsx";

export const TestCaseItemCard = ({
    testcase,
    index,
    dialect = "MYSQL",
    hasMultipleDialects = false,
    schemaSql = "",
    inputMode = "code",
    syncSignal = 0,
    modeAndDialectControls,
    onInputModeChange,
    onUpdate,
    onRemove
}) => {
    const handleApplyGeneratedSql = (generatedSql, shouldSwitchToCode = false) => {
        onUpdate(testcase.id, "sql", generatedSql);
        if (shouldSwitchToCode) {
            onInputModeChange?.("code");
        }
    };

    const metaControls = (
        <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
            <FormInput
                size="small"
                fullWidth={false}
                value={testcase.name}
                onChange={(e) => onUpdate(testcase.id, "name", e.target.value)}
                placeholder={`Bộ kiểm thử ${index + 1}`}
                sx={{width: {xs: 120, sm: 200}}}
            />
            <FormControlLabel
                sx={{m: 0}}
                control={
                    <Checkbox
                        checked={testcase.visible}
                        onChange={(e) => onUpdate(testcase.id, "visible", e.target.checked)}
                        size="small"
                        color="primary"
                    />
                }
                label={
                    <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                        {testcase.visible ? (
                            <VisibilityOutlined sx={{fontSize: 17, color: "success.main"}} />
                        ) : (
                            <VisibilityOffOutlined sx={{fontSize: 17, color: "text.secondary"}} />
                        )}
                        <Typography variant="body2" sx={{fontSize: "0.8125rem", fontWeight: 600, color: testcase.visible ? "text.primary" : "text.secondary"}}>
                            <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                                {testcase.visible ? "Hiện với học viên" : "Ẩn với học viên"}
                            </Box>
                            <Box component="span" sx={{display: {xs: "inline", sm: "none"}}}>
                                {testcase.visible ? "Hiện" : "Ẩn"}
                            </Box>
                        </Typography>
                    </Box>
                }
            />
        </Box>
    );

    const shortcutItems = [
        {keys: ["Alt", "+", "N"], label: "Thêm testcase mới"},
        {keys: ["Alt", "+", "Delete"], label: "Xóa testcase hiện tại"},
        {keys: ["Alt", "+", "←", "/", "→"], label: "Chuyển tab testcase"},
        ...(hasMultipleDialects ? [{keys: ["Alt", "+", "Q"], label: "Chuyển phương ngữ"}] : []),
        ...(inputMode === "visual"
            ? [
                {keys: ["Tab", "/", "Shift", "+", "Tab"], label: "Chuyển qua lại giữa các cột"},
                {keys: ["Enter"], label: "Xuống dòng / Thêm dòng mới"},
                {keys: ["↑", "/", "↓"], label: "Di chuyển giữa các dòng"},
                {keys: ["Backspace"], label: "Lùi ô / Xóa dòng trống"},
                {keys: ["Ctrl", "+", "Backspace"], label: "Xóa dòng hiện tại"},
                {keys: ["Ctrl", "+", "Z", "/", "Y"], label: "Hoàn tác / Làm lại xóa dòng"}
            ]
            : [])
    ];

    const shortcutTooltip = (
        <ShortcutTooltip
            title="Phím tắt"
            items={shortcutItems}
            triggerSx={{display: {xs: "none", sm: "inline-flex"}}}
        />
    );

    const deleteButton = (
        <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
            {modeAndDialectControls}
            <TooltipButton
                title="Xóa testcase (Alt + Delete)"
                size="small"
                variant="outlined"
                color="error"
                startIcon={<DeleteOutlined />}
                onClick={() => onRemove(testcase.id)}
                sx={{
                    minWidth: {xs: 32, sm: "auto"},
                    px: {xs: 0.75, sm: 1.5},
                    "& .MuiButton-startIcon": {mr: {xs: 0, sm: 1}},
                    borderRadius: 1,
                    textTransform: "none",
                    fontWeight: 600,
                    borderColor: "divider",
                    "&:hover": {borderColor: "error.main"}
                }}
            >
                <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>Xóa testcase</Box>
            </TooltipButton>
            {shortcutTooltip}
        </Box>
    );

    if (inputMode === "visual") {
        return (
            <TestCaseTableDataBuilder
                schemaSql={schemaSql}
                initialInsertSql={testcase.sql}
                dialect={dialect}
                syncSignal={syncSignal}
                metaControls={metaControls}
                deleteButton={deleteButton}
                onApplySql={handleApplyGeneratedSql}
            />
        );
    }

    return (
        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
            <Box
                sx={{
                    px: 2,
                    py: 1.25,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                {metaControls}
                {deleteButton}
            </Box>

            <Box sx={{flex: 1, minHeight: 240, p: 2, display: "flex", flexDirection: "column"}}>
                <SqlCodeToolbarEditor
                    value={testcase.sql}
                    onChange={(val) => onUpdate(testcase.id, "sql", val || "")}
                    height="100%"
                    sx={{flex: 1, minHeight: 220}}
                />
            </Box>
        </Box>
    );
};