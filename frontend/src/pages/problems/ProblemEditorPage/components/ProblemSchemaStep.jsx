import {Accordion, AccordionDetails, AccordionSummary, Box, Grid, Typography} from "@mui/material";
import {KeyboardArrowDown} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";

export const ProblemSchemaStep = ({
    schemaSql = "",
    starterSql = "",
    solutionSql = "",
    onChange,
    onStarterSqlChange,
    onSolutionSqlChange
}) => {
    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <Box>
                <Typography variant="h6" sx={{fontWeight: 700}}>
                    Cấu trúc bảng (Database Schema)
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Viết các câu lệnh DDL (CREATE TABLE, ALTER TABLE...) để định nghĩa lược đồ cơ sở dữ liệu cho bài toán.
                </Typography>
            </Box>

            <SqlCodeToolbarEditor
                value={schemaSql}
                onChange={(val) => onChange?.(val || "")}
                height={500}
            />

            <Accordion
                defaultExpanded
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "8px !important",
                    backgroundColor: "background.paper",
                    "&:before": {display: "none"}
                }}
            >
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Mã khởi tạo & Truy vấn mẫu (Tùy chọn)
                    </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                        Cung cấp đoạn code SQL khung ban đầu cho học viên hoặc lời giải chuẩn để kiểm tra tính đúng đắn.
                    </Typography>
                    <Grid container spacing={2.5}>
                        <Grid size={{xs: 12, md: 6}}>
                            <MonacoCodeEditor
                                label="Đoạn mã gợi ý khởi đầu (Starter SQL)"
                                value={starterSql}
                                onChange={(val) => onStarterSqlChange?.(val || "")}
                                height="260px"
                                placeholder="SELECT ... FROM ..."
                            />
                        </Grid>
                        <Grid size={{xs: 12, md: 6}}>
                            <MonacoCodeEditor
                                label="Truy vấn lời giải chuẩn (Solution SQL)"
                                value={solutionSql}
                                onChange={(val) => onSolutionSqlChange?.(val || "")}
                                height="260px"
                                placeholder="SELECT e.name, d.name FROM ..."
                            />
                        </Grid>
                    </Grid>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};
