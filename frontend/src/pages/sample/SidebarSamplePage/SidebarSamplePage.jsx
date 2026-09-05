import { useState } from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Button,
    Card,
    Chip,
    Grid,
    Typography
} from "@mui/material";
import { ArrowBack, CheckCircle, KeyboardArrowDown } from "@mui/icons-material";
import { TEST_SIDEBAR_SECTIONS, PROBLEM_CREATION_STEPS } from "./SampleSidebarConfig.jsx";
import { SAMPLE_NAVBAR_CONFIG } from "./SampleNavbarConfig.jsx";
import { SidebarLayout } from "@layouts/SidebarLayout.jsx";
import { MarkdownEditorCard } from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import { StepCardGroup } from "@ui/card/StepCardItem.jsx";
import { FormSelect } from "@ui/form/FormSelect.jsx";
import { FormInput } from "@ui/form/FormInput.jsx";
import { TooltipButton } from "@ui/button/TooltipButton.jsx";

const DEFAULT_MARKDOWN = `# Nhân viên có lương cao hơn quản lý

## Mô tả
Viết một truy vấn SQL để tìm những nhân viên có mức lương cao hơn quản lý trực tiếp của họ.
Trả về tên nhân viên và mức lương tương ứng.

\`\`\`sql
select * from employees
\`\`\`

## Cấu trúc bảng (Schema)
Bảng: 'Employees'

| Tên cột    | Kiểu dữ liệu |
| :--------- | :----------- |
| id         | int          |
| name       | varchar      |
| salary     | int          |
| manager_id | int          |

## Ví dụ
### Dữ liệu đầu vào
Bảng Employees:

| id | name  | salary | manager_id |
| :- | :---- | :----- | :--------- |
| 1  | Joe   | 70000  | 3          |
| 2  | Henry | 80000  | 4          |
| 3  | Sam   | 60000  | Null       |
| 4  | Max   | 90000  | Null       |

### Kết quả mong muốn
| Employee |
| :------- |
| Joe      |
`;

export const SidebarSamplePage = () => {
    const [markdownContent, setMarkdownContent] = useState(DEFAULT_MARKDOWN);

    return (
        <SidebarLayout sidebarSections={TEST_SIDEBAR_SECTIONS} navbarConfig={SAMPLE_NAVBAR_CONFIG}>
            <Box sx={{ maxWidth: 1400, mx: "auto", pb: 6 }}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "stretch", md: "center" },
                        gap: 2,
                        mb: 3
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: { xs: "flex-start", sm: "center" },
                            gap: 2,
                            minWidth: 0
                        }}
                    >
                        <TooltipButton
                            title="Quay lại trang trước"
                            variant="outlined"
                            size="small"
                            sx={{
                                minWidth: 40,
                                width: 40,
                                height: 40,
                                borderRadius: 1.5,
                                borderColor: "divider",
                                color: "text.primary",
                                flexShrink: 0
                            }}
                        >
                            <ArrowBack sx={{ fontSize: 20 }} />
                        </TooltipButton>
                        <Box sx={{ minWidth: 0 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                                <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: "1.25rem", sm: "1.5rem" } }}>
                                    Thêm bài tập mới
                                </Typography>
                                <Chip
                                    label="BẢN NHÁP"
                                    size="small"
                                    variant="outlined"
                                    sx={{ borderRadius: 1, fontWeight: 600, height: 20, fontSize: 10 }}
                                />
                            </Box>
                            <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
                                Tạo bài tập SQL mới cho nền tảng học tập.
                            </Typography>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: "stretch",
                            gap: 1.5,
                            flexShrink: 0
                        }}
                    >
                        <Button
                            variant="outlined"
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                borderColor: "divider",
                                color: "text.primary",
                                whiteSpace: "nowrap",
                                px: 2.5
                            }}
                        >
                            Lưu bản nháp
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                boxShadow: "none",
                                whiteSpace: "nowrap",
                                px: 2.5
                            }}
                        >
                            Xuất bản bài tập
                        </Button>
                    </Box>
                </Box>

                <StepCardGroup steps={PROBLEM_CREATION_STEPS} />

                <Grid container spacing={3} alignItems="stretch">
                    <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex", flexDirection: "column" }}>
                        <MarkdownEditorCard
                            value={markdownContent}
                            onChange={(val) => setMarkdownContent(val || "")}
                            height={480}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 5 }} sx={{ display: "flex", flexDirection: "column" }}>
                        <Card elevation={0} sx={{ p: 3, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%", display: "flex", flexDirection: "column" }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3 }}>
                                Thông tin cơ bản
                            </Typography>

                            <Grid container spacing={2}>
                                <Grid size={12}>
                                    <FormInput
                                        label="Tiêu đề bài tập"
                                        required
                                        defaultValue="Nhân viên có lương cao hơn quản lý"
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <FormSelect
                                        label="Chủ đề"
                                        defaultValue="select"
                                        options={[
                                            { value: "select", label: "Chọn chủ đề" },
                                            { value: "sql", label: "Truy vấn SQL Select" },
                                            { value: "joins", label: "Kết nối bảng (Joins)" },
                                            { value: "aggregates", label: "Hàm tổng hợp (Aggregates)" }
                                        ]}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <FormSelect
                                        label="Loại câu hỏi"
                                        required
                                        defaultValue="query"
                                        options={[
                                            { value: "query", label: "VIẾT TRUY VẤN" },
                                            { value: "multiple", label: "TRẮC NGHIỆM" }
                                        ]}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <FormSelect
                                        label="Độ khó"
                                        required
                                        defaultValue="easy"
                                        options={[
                                            { value: "easy", label: "DỄ" },
                                            { value: "medium", label: "TRUNG BÌNH" },
                                            { value: "hard", label: "KHÓ" }
                                        ]}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <FormSelect
                                        label="Trạng thái"
                                        required
                                        defaultValue="draft"
                                        options={[
                                            { value: "draft", label: "BẢN NHÁP" },
                                            { value: "published", label: "ĐÃ XUẤT BẢN" }
                                        ]}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <FormInput
                                        label="Giới hạn thời gian (ms)"
                                        required
                                        type="number"
                                        defaultValue={1000}
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <FormInput
                                        label="Giới hạn bộ nhớ (MB)"
                                        type="number"
                                        defaultValue={256}
                                        description="Giới hạn bộ nhớ tùy chọn khi thực thi câu truy vấn."
                                        descriptionPosition="top"
                                    />
                                </Grid>

                                <Grid size={12}>
                                    <FormInput
                                        label="Thẻ phân loại (Tags)"
                                        placeholder="Nhập thẻ phân loại..."
                                        description="Nhấn Enter để thêm thẻ mới"
                                        descriptionPosition="bottom"
                                    />
                                </Grid>
                            </Grid>

                            <Accordion
                                elevation={0}
                                sx={{
                                    mt: 3,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 1.5,
                                    "&:before": { display: "none" }
                                }}
                            >
                                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                        Cài đặt nâng cao
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                        Cấu hình công cụ cơ sở dữ liệu tùy chỉnh, quyền truy cập sandbox lược đồ SQL hoặc kết nối cơ sở dữ liệu mẫu.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </Card>
                    </Grid>
                </Grid>

                <Box
                    sx={{
                        mt: 4,
                        pt: 3,
                        borderTop: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "stretch", sm: "center" },
                        gap: 2
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <CheckCircle sx={{ color: "success.main", fontSize: 20 }} />
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                            Đã lưu tất cả thay đổi • 2 phút trước
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: "stretch",
                            gap: 1.5
                        }}
                    >
                        <Button
                            variant="outlined"
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                borderColor: "divider",
                                color: "text.primary",
                                px: 2.5
                            }}
                        >
                            Hủy bỏ
                        </Button>
                        <Button
                            variant="outlined"
                            disabled
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                px: 2.5
                            }}
                        >
                            Quay lại
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                boxShadow: "none",
                                px: 2.5
                            }}
                        >
                            Tiếp theo: Lược đồ
                        </Button>
                    </Box>
                </Box>
            </Box>
        </SidebarLayout>
    );
};