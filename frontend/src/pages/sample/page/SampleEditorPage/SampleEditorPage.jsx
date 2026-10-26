import { useState } from "react";
import { Alert, AlertTitle, Box, Card, Chip, Grid, Tab, Tabs, Typography } from "@mui/material";
import { CheckCircleOutlined, Code, EditNote, Person, School, Visibility } from "@mui/icons-material";
import { MarkdownEditorCard } from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import { SqlCodeEditorCard } from "@ui/editor/code/SqlCodeEditorCard.jsx";

const SAMPLE_TEACHER_MARKDOWN = `# Bài tập SQL: Nhân viên có lương cao hơn quản lý

Tìm tất cả các nhân viên có mức lương cao hơn quản lý trực tiếp của họ.

> [!NOTE]
> Bài tập giúp rèn luyện kỹ năng kết nối bảng với chính nó (**Self Join**) và so sánh các trường dữ liệu cùng loại.

### Cấu trúc bảng (Schema)

\`\`\`sql
CREATE TABLE Employee (
    id INT PRIMARY KEY,
    name VARCHAR(255),
    salary INT,
    manager_id INT
);
\`\`\`

### Dữ liệu mẫu (Example Data)

| id | name  | salary | manager_id |
| :--- | :--- | :--- | :--- |
| 1  | Joe   | 70000  | 3          |
| 2  | Henry | 80000  | 4          |
| 3  | Sam   | 60000  | NULL       |
| 4  | Max   | 90000  | NULL       |

### Kết quả mong muốn

| Employee |
| :--- |
| Joe      |

> [!TIP]
> Sử dụng mệnh đề \`WHERE\` để so sánh lương giữa 2 alias của bảng Employee.
`;

const SAMPLE_STUDENT_QUERY = `SELECT 
    e1.name AS Employee
FROM 
    Employee e1
JOIN 
    Employee e2 ON e1.manager_id = e2.id
WHERE 
    e1.salary > e2.salary;`;

const SAMPLE_REVIEW_QUERY = `-- Bài nộp của học viên: Nguyễn Văn A (MSSV: 2024001)
-- Thời gian nộp: 2026-08-29 22:30:15
-- Kết quả: 100/100 (Pass 5/5 Testcases - 12ms)

SELECT 
    emp.name AS Employee
FROM 
    Employee emp
INNER JOIN 
    Employee mgr ON emp.manager_id = mgr.id
WHERE 
    emp.salary > mgr.salary;`;

export const SampleEditorPage = () => {
    const [activeTab, setActiveTab] = useState(0);

    const [teacherMarkdown, setTeacherMarkdown] = useState(SAMPLE_TEACHER_MARKDOWN);
    const [studentSql, setStudentSql] = useState(SAMPLE_STUDENT_QUERY);
    const [runOutput, setRunOutput] = useState(null);

    const handleRunSql = () => {
        setRunOutput({
            status: "success",
            message: "Truy vấn thực thi thành công! Khớp 100% kết quả kiểm thử mẫu.",
            executedAt: new Date().toLocaleTimeString(),
            rows: [
                { Employee: "Joe" }
            ]
        });
    };

    const handleResetSql = () => {
        setStudentSql("SELECT \n    \nFROM \n    Employee;");
        setRunOutput(null);
    };

    return (
        <Box sx={{ pb: 8 }}>
            <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "text.primary" }}>
                        Bộ công cụ Soạn thảo Code (SeeQL Editor Suite)
                    </Typography>
                    <Chip label="Sample Showcase" color="primary" size="small" sx={{ fontWeight: 700 }} />
                </Box>
                <Typography variant="body1" sx={{ color: "text.secondary" }}>
                    Trang trình diễn 3 biến thể Editor tối ưu cho từng vai trò người dùng: Soạn đề Markdown cho Giáo
                    viên, Viết truy vấn cho Sinh viên, và Xem lại bài nộp (Chỉ đọc).
                </Typography>
            </Box>

            <Card elevation={0} sx={{
                mb: 4,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}>
                <Tabs
                    value={activeTab}
                    onChange={(e, val) => setActiveTab(val)}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 48,
                            fontSize: "0.875rem"
                        }
                    }}
                >
                    <Tab icon={<School sx={{ fontSize: 18 }} />} iconPosition="start"
                        label="1. Giảng viên: Soạn đề Markdown & SQL" />
                    <Tab icon={<Code sx={{ fontSize: 18 }} />} iconPosition="start"
                        label="2. Sinh viên: Viết & Chạy truy vấn SQL" />
                    <Tab icon={<Visibility sx={{ fontSize: 18 }} />} iconPosition="start"
                        label="3. Sinh viên / Chấm bài: Xem lại Code (Read-Only)" />
                </Tabs>
            </Card>

            {activeTab === 0 && (
                <Grid container spacing={3}>
                    <Grid size={12}>
                        <Alert severity="info" sx={{ mb: 2, borderRadius: 1.5 }}>
                            <AlertTitle sx={{ fontWeight: 700 }}>Chế độ Giảng viên Soạn đề bài</AlertTitle>
                            Tích hợp đầy đủ: Macro định dạng, Menu mẫu đề bài 1-click, Căn thẳng hàng bảng tự động,
                            Dán ảnh trực tiếp từ Clipboard, Tự động viết HOA SQL trong khối code và Tab xem trước
                            sống động.
                        </Alert>
                        <MarkdownEditorCard
                            value={teacherMarkdown}
                            onChange={setTeacherMarkdown}
                            height={520}
                        />
                    </Grid>
                </Grid>
            )}

            {activeTab === 1 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <SqlCodeEditorCard
                            title="Trình soạn thảo SQL (Sinh viên làm bài)"
                            value={studentSql}
                            onChange={setStudentSql}
                            onRun={handleRunSql}
                            onReset={handleResetSql}
                            height={440}
                        />

                        {runOutput && (
                            <Alert
                                icon={<CheckCircleOutlined fontSize="inherit" />}
                                severity="success"
                                sx={{ mt: 2.5, borderRadius: 1.5 }}
                            >
                                <AlertTitle sx={{ fontWeight: 700 }}>
                                    {runOutput.message} ({runOutput.executedAt})
                                </AlertTitle>
                                <Typography variant="body2" sx={{ fontFamily: "monospace", mt: 0.5 }}>
                                    Kết quả trả về: {JSON.stringify(runOutput.rows)}
                                </Typography>
                            </Alert>
                        )}
                    </Grid>

                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Card elevation={0} sx={{
                            p: 3,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%"
                        }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                <EditNote sx={{ color: "primary.main" }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                    Tính năng Trình làm bài SQL
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                                • <b>Gợi ý từ khóa toàn màn hình:</b> Nhấn <code>Ctrl + Space</code> để hiển thị gợi ý
                                60+ từ khóa SQL.
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                                • <b>Tự động viết HOA SQL:</b> Gõ chữ thường
                                (như <code>select</code>, <code>from</code>, <code>where</code>) và nhấn dấu
                                cách/Enter để tự động chuyển thành chữ HOA.
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                                • <b>Phím tắt Chạy code:</b> Nhấn <code>Ctrl + Enter</code> để thực thi truy vấn
                                ngay lập tức.
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                                • <b>Phóng to / Thu nhỏ:</b> Cụm nút +/- kích thước font chữ trực quan.
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {activeTab === 2 && (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <SqlCodeEditorCard
                            title="Xem lại bài nộp (Lịch sử làm bài)"
                            value={SAMPLE_REVIEW_QUERY}
                            readOnly={true}
                            height={440}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Card elevation={0} sx={{
                            p: 3,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%"
                        }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                <Person sx={{ color: "text.secondary" }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                    Chế độ Khóa chỉnh sửa (Read-Only)
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                                • Khóa toàn bộ con trỏ và thao tác sửa đổi nội dung.
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 2 }}>
                                • Giữ nguyên tính năng tô màu cú pháp, đánh số dòng và sao chép văn bản.
                            </Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                                • Tích hợp nhãn <b>CHỈ ĐỌC</b> góc trên và phóng to/thu nhỏ cỡ chữ linh hoạt.
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>
            )}
        </Box>
    );
};
