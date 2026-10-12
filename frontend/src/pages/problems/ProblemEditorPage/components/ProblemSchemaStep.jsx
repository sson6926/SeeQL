import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";
import { SqlCodeToolbarEditor } from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import { MonacoCodeEditor } from "@ui/editor/code/MonacoCodeEditor.jsx";

export const ProblemSchemaStep = ({
    schemaSql = "",
    starterSql = "",
    solutionSql = "",
    onChange,
    onStarterSqlChange,
    onSolutionSqlChange
}) => {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Cấu trúc bảng
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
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
                    "&:before": { display: "none" }
                }}
            >
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Đoạn mã gợi ý khởi đầu
                    </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                        Đoạn mã SQL khung mẫu hiển thị sẵn trong khung soạn thảo khi học viên mở bài làm.
                    </Typography>
                    <MonacoCodeEditor
                        label="Đoạn mã gợi ý"
                        value={starterSql}
                        onChange={(val) => onStarterSqlChange?.(val || "")}
                        height="240px"
                        placeholder="SELECT ... FROM ..."
                    />
                </AccordionDetails>
            </Accordion>

            <Accordion
                defaultExpanded
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "8px !important",
                    backgroundColor: "background.paper",
                    "&:before": { display: "none" }
                }}
            >
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Truy vấn lời giải chuẩn
                    </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                        Câu truy vấn SQL chính xác của giáo viên dùng để thực thi sinh kết quả mong muốn và đối chiếu chấm bài.
                    </Typography>
                    <MonacoCodeEditor
                        label="Lời giải chuẩn "
                        value={solutionSql}
                        onChange={(val) => onSolutionSqlChange?.(val || "")}
                        height="240px"
                        placeholder="SELECT e.name, d.name FROM ..."
                    />
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};
