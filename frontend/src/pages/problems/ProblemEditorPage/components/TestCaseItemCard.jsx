import {Box, Card, Checkbox, Divider, FormControlLabel, IconButton, Typography} from "@mui/material";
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
        <Card
            elevation={0}
            sx={{
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                overflow: "hidden"
            }}
        >
            <Box
                sx={{
                    px: 2.5,
                    py: 1.5,
                    backgroundColor: "action.hover",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 2, flex: 1, minWidth: 260}}>
                    <FormInput
                        size="small"
                        value={testcase.name}
                        onChange={(e) => onUpdate(testcase.id, "name", e.target.value)}
                        placeholder={`Bộ kiểm thử ${index + 1}`}
                        sx={{maxWidth: 240}}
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

                <IconButton
                    size="small"
                    color="error"
                    onClick={() => onRemove(testcase.id)}
                    aria-label="Xóa bộ kiểm thử"
                    sx={{
                        color: "error.main",
                        "&:hover": {backgroundColor: "action.hover"}
                    }}
                >
                    <DeleteOutlined fontSize="small" />
                </IconButton>
            </Box>

            <Divider />

            <Box sx={{p: 2.5}}>
                <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1}}>
                    Nhập các câu lệnh SQL chèn dữ liệu mẫu cho bộ kiểm thử này:
                </Typography>
                <SqlCodeToolbarEditor
                    value={testcase.sql}
                    onChange={(val) => onUpdate(testcase.id, "sql", val || "")}
                    height={200}
                />
            </Box>
        </Card>
    );
};
