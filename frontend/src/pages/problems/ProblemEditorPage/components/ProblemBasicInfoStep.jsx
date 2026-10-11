import {Box, Card, Grid, Typography} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {FormTagInput} from "@ui/form/FormTagInput.jsx";
import {MarkdownEditorCard} from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import {POPULAR_PROBLEM_TAGS, PROBLEM_DIFFICULTIES, PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

export const ProblemBasicInfoStep = ({formData, errors = {}, updateField}) => {
    const {
        title = "",
        topic = "BASIC_SELECT",
        difficulty = "EASY",
        timeLimit = 1000,
        memoryLimit = 256,
        tags = "",
        markdownContent = ""
    } = formData;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <Card
                elevation={0}
                sx={{
                    p: 3,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 2}}>
                    1. Thông tin cơ bản
                </Typography>

                <Grid container spacing={2.5}>
                    <Grid size={{xs: 12}}>
                        <FormInput
                            label="Tiêu đề bài tập"
                            placeholder="Ví dụ: Tìm nhân viên có mức lương cao nhất theo phòng ban"
                            required
                            value={title}
                            onChange={(e) => updateField("title", e.target.value)}
                            error={Boolean(errors.title)}
                            helperText={errors.title}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <FormSelect
                            label="Chủ đề kiến thức"
                            value={topic}
                            onChange={(e) => updateField("topic", e.target.value)}
                            options={PROBLEM_TOPICS}
                            required
                            error={Boolean(errors.topic)}
                            helperText={errors.topic}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <FormSelect
                            label="Độ khó bài tập"
                            value={difficulty}
                            onChange={(e) => updateField("difficulty", e.target.value)}
                            options={PROBLEM_DIFFICULTIES}
                            required
                            error={Boolean(errors.difficulty)}
                            helperText={errors.difficulty}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <FormInput
                            label="Thời gian chạy tối đa (ms)"
                            type="number"
                            placeholder="1000"
                            value={timeLimit}
                            onChange={(e) => updateField("timeLimit", Number(e.target.value))}
                            required
                            error={Boolean(errors.timeLimit)}
                            helperText={errors.timeLimit || "Thời gian tối đa hệ thống chấm cho phép một truy vấn thực thi"}
                        />
                    </Grid>

                    <Grid size={{xs: 12, sm: 6}}>
                        <FormInput
                            label="Bộ nhớ tối đa (MB)"
                            type="number"
                            placeholder="256"
                            value={memoryLimit}
                            onChange={(e) => updateField("memoryLimit", Number(e.target.value))}
                            required
                            error={Boolean(errors.memoryLimit)}
                            helperText={errors.memoryLimit || "Dung lượng RAM tối đa cấp phát cho phiên thực thi SQL"}
                        />
                    </Grid>

                    <Grid size={{xs: 12}}>
                        <FormTagInput
                            label="Thẻ phân loại (Tags)"
                            placeholder="Gõ tên thẻ và nhấn Enter hoặc dấu phẩy..."
                            value={tags}
                            onChange={(newVal) => updateField("tags", newVal)}
                            popularTags={POPULAR_PROBLEM_TAGS}
                            helperText="Gợi ý: SQL, Group By, Window Function, LeetCode, Joins"
                        />
                    </Grid>
                </Grid>
            </Card>

            <MarkdownEditorCard
                label="2. Nội dung mô tả đề bài (Markdown)"
                placeholder="Nhập mô tả đề bài chi tiết, cấu trúc bảng minh họa, ví dụ đầu vào và đầu ra..."
                value={markdownContent}
                onChange={(newVal) => updateField("markdownContent", newVal)}
                error={Boolean(errors.markdownContent)}
                helperText={errors.markdownContent}
            />
        </Box>
    );
};
