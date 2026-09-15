import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    Typography
} from "@mui/material";
import {Add, DeleteOutlined, Visibility, VisibilityOff} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {FormInput} from "@ui/form/FormInput.jsx";

export const ProblemTestCaseStep = ({testcases = [], onChange}) => {
    const handleAddTestcase = () => {
        const newCase = {
            id: String(Date.now()),
            name: `Testcase ${testcases.length + 1}`,
            visible: true,
            sql: ""
        };
        onChange([...testcases, newCase]);
    };

    const handleRemoveTestcase = (id) => {
        onChange(testcases.filter((tc) => tc.id !== id));
    };

    const handleUpdateTestcase = (id, field, value) => {
        onChange(
            testcases.map((tc) => (tc.id === id ? {...tc, [field]: value} : tc))
        );
    };

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
            <Box>
                <Typography variant="h6" sx={{fontWeight: 700}}>
                    Bộ kiểm thử (Testcases)
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Thêm các câu lệnh SQL chèn dữ liệu mẫu (INSERT INTO...) và cấu hình ẩn/hiện đối với học viên.
                </Typography>
            </Box>

            {testcases.map((tc, index) => (
                <Card
                    key={tc.id}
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
                                value={tc.name}
                                onChange={(e) => handleUpdateTestcase(tc.id, "name", e.target.value)}
                                placeholder={`Testcase ${index + 1}`}
                                sx={{maxWidth: 240}}
                            />
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={tc.visible}
                                        onChange={(e) => handleUpdateTestcase(tc.id, "visible", e.target.checked)}
                                        size="small"
                                        color="primary"
                                    />
                                }
                                label={
                                    <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                                        {tc.visible ? (
                                            <Visibility sx={{fontSize: 18, color: "success.main"}} />
                                        ) : (
                                            <VisibilityOff sx={{fontSize: 18, color: "text.secondary"}} />
                                        )}
                                        <Typography variant="body2" sx={{fontSize: "0.8125rem", fontWeight: 600, color: tc.visible ? "text.primary" : "text.secondary"}}>
                                            {tc.visible ? "Hiện với học viên" : "Ẩn (Chấm ngầm)"}
                                        </Typography>
                                    </Box>
                                }
                            />
                        </Box>

                        <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleRemoveTestcase(tc.id)}
                            aria-label="Xóa testcase"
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
                            Nhập các câu lệnh SQL chèn dữ liệu mẫu cho testcase này:
                        </Typography>
                        <SqlCodeToolbarEditor
                            value={tc.sql}
                            onChange={(val) => handleUpdateTestcase(tc.id, "sql", val || "")}
                            height={200}
                        />
                    </Box>
                </Card>
            ))}

            <Box sx={{display: "flex", justifyContent: "center", mt: 1}}>
                <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={handleAddTestcase}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        py: 1,
                        px: 3,
                        "&:hover": {borderColor: "primary.main", backgroundColor: "action.hover"}
                    }}
                >
                    Thêm Testcase mới
                </Button>
            </Box>
        </Box>
    );
};
