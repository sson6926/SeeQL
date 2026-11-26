import {Box, Button, Checkbox, FormControlLabel, Typography} from "@mui/material";
import {DeleteOutlined, VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {FormInput} from "@ui/form/FormInput.jsx";

export const TestCaseItemCard = ({
    testcase,
    index,
    onUpdate,
    onRemove
}) => {
    return (
        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 1.5}}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    flexShrink: 0
                }}
            >
                <FormInput
                    size="small"
                    value={testcase.name}
                    onChange={(e) => onUpdate(testcase.id, "name", e.target.value)}
                    placeholder={`Bộ kiểm thử ${index + 1}`}
                    sx={{maxWidth: 260}}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={testcase.visible}
                            onChange={(e) => onUpdate(testcase.id, "visible", e.target.checked)}
                            size="small"
                            color="primary"
                        />
                    }
                    label={
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                            {testcase.visible ? (
                                <VisibilityOutlined sx={{fontSize: 18, color: "success.main"}} />
                            ) : (
                                <VisibilityOffOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                            )}
                            <Typography variant="body2" sx={{fontSize: "0.8125rem", fontWeight: 600, color: testcase.visible ? "text.primary" : "text.secondary"}}>
                                {testcase.visible ? "Hiện với học viên" : "Ẩn với học viên"}
                            </Typography>
                        </Box>
                    }
                />
            </Box>

            <Box sx={{flex: 1, minHeight: 240, display: "flex", flexDirection: "column"}}>
                <SqlCodeToolbarEditor
                    value={testcase.sql}
                    onChange={(val) => onUpdate(testcase.id, "sql", val || "")}
                    height="100%"
                    sx={{flex: 1, minHeight: 220}}
                />
            </Box>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, flexShrink: 0}}>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Nhập các câu lệnh SQL chèn dữ liệu mẫu (INSERT INTO) cho bộ kiểm thử này.
                </Typography>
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
                    Xóa bộ kiểm thử này
                </Button>
            </Box>
        </Box>
    );
};
