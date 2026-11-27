import {Box, Button, Checkbox, FormControlLabel, Typography} from "@mui/material";
import {DeleteOutlined, VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {FormInput} from "@ui/form/FormInput.jsx";
import {TestCaseTableDataBuilder} from "./TestCaseTableDataBuilder.jsx";

export const TestCaseItemCard = ({
    testcase,
    index,
    dialect = "MYSQL",
    schemaSql = "",
    inputMode = "code",
    syncSignal = 0,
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
                sx={{width: 200}}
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
                            {testcase.visible ? "Hiện với học viên" : "Ẩn với học viên"}
                        </Typography>
                    </Box>
                }
            />
        </Box>
    );

    const deleteButton = (
        <Button
            size="small"
            variant="outlined"
            color="error"
            startIcon={<DeleteOutlined />}
            onClick={() => onRemove(testcase.id)}
            sx={{
                borderRadius: 1,
                textTransform: "none",
                fontWeight: 600,
                borderColor: "divider",
                "&:hover": {borderColor: "error.main"}
            }}
        >
            Xóa testcase
        </Button>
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