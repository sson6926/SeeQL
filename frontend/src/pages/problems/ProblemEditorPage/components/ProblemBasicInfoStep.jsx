import {Card, Grid, Typography} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {MarkdownEditorCard} from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import {PROBLEM_DIFFICULTIES, PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

export const ProblemBasicInfoStep = ({
    formData,
    errors = {},
    updateField,
    topicOptions = [],
    isEditMode = false
}) => {
    const {
        title = "",
        slug = "",
        topic = "",
        topicIds = [],
        difficulty = "EASY",
        questionType = "QUERY",
        timeLimit = 1000,
        memoryLimit = 256,
        markdownContent = ""
    } = formData;

    const availableTopics = topicOptions.length > 0 ? topicOptions : PROBLEM_TOPICS;

    const handleTitleChange = (val) => {
        updateField("title", val);
        if (!slug || slug.trim() === "") {
            const autoSlug = val
                .toLowerCase()
                .trim()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[đĐ]/g, "d")
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/[\s_-]+/g, "-")
                .replace(/^-+|-+$/g, "");
            updateField("slug", autoSlug);
        }
    };

    const handleTopicChange = (val) => {
        updateField("topic", val);
        const selectedId = Number(val);
        if (!isNaN(selectedId) && selectedId > 0) {
            updateField("topicIds", [selectedId]);
        }
    };

    return (
        <Grid container spacing={3} alignItems="stretch">
            <Grid size={{xs: 12, md: 7}} sx={{display: "flex", flexDirection: "column", minHeight: 0}}>
                <MarkdownEditorCard
                    value={markdownContent}
                    onChange={(val) => updateField("markdownContent", val || "")}
                    sx={{flex: 1, minHeight: 0, height: "100%", display: "flex", flexDirection: "column"}}
                />
            </Grid>

            <Grid size={{xs: 12, md: 5}} sx={{display: "flex", flexDirection: "column"}}>
                <Card
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column"
                    }}
                >
                    <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 3}}>
                        Thông tin cơ bản
                    </Typography>

                    <Grid container spacing={3}>
                        <Grid size={12}>
                            <FormInput
                                label="Tiêu đề bài tập"
                                required
                                placeholder="Nhập tiêu đề bài tập..."
                                value={title}
                                onChange={(e) => handleTitleChange(e.target.value)}
                                error={Boolean(errors.title)}
                                helperText={errors.title}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormInput
                                label="Đường dẫn định danh (Slug)"
                                required
                                placeholder="duong-dan-bai-tap"
                                value={slug}
                                onChange={(e) => updateField("slug", e.target.value)}
                                error={Boolean(errors.slug)}
                                helperText={errors.slug}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormSelect
                                label="Chủ đề"
                                value={topic || (topicIds?.[0] ? String(topicIds[0]) : "")}
                                onChange={(e) => handleTopicChange(e.target.value)}
                                options={availableTopics}
                                error={Boolean(errors.topic || errors.topicIds)}
                                helperText={errors.topic || errors.topicIds}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormSelect
                                label="Loại câu hỏi"
                                required
                                value={questionType}
                                onChange={(e) => updateField("questionType", e.target.value)}
                                options={[
                                    {value: "QUERY", label: "VIẾT TRUY VẤN"},
                                    {value: "STORED_PROCEDURE", label: "THỦ TỤC LƯU TRỮ"}
                                ]}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormSelect
                                label="Độ khó"
                                required
                                value={difficulty}
                                onChange={(e) => updateField("difficulty", e.target.value)}
                                options={PROBLEM_DIFFICULTIES}
                                error={Boolean(errors.difficulty)}
                                helperText={errors.difficulty}
                            />
                        </Grid>

                        {isEditMode && (
                            <Grid size={12}>
                                <FormSelect
                                    label="Trạng thái bài tập"
                                    required
                                    value={formData.problemStatus || "PUBLISHED"}
                                    onChange={(e) => updateField("problemStatus", e.target.value)}
                                    options={[
                                        {value: "PUBLISHED", label: "ĐÃ XUẤT BẢN"},
                                        {value: "DRAFT", label: "BẢN NHÁP"},
                                        {value: "ARCHIVED", label: "ĐÃ LƯU TRỮ"}
                                    ]}
                                />
                            </Grid>
                        )}


                        <Grid size={12}>
                            <FormInput
                                label="Giới hạn thời gian (ms)"
                                required
                                type="number"
                                value={timeLimit}
                                onChange={(e) => updateField("timeLimit", Number(e.target.value))}
                                error={Boolean(errors.timeLimit)}
                                helperText={errors.timeLimit}
                            />
                        </Grid>

                        <Grid size={12}>
                            <FormInput
                                label="Giới hạn bộ nhớ (MB)"
                                type="number"
                                value={memoryLimit}
                                onChange={(e) => updateField("memoryLimit", Number(e.target.value))}
                                description="Giới hạn bộ nhớ tùy chọn khi thực thi câu truy vấn."
                                descriptionPosition="top"
                                error={Boolean(errors.memoryLimit)}
                                helperText={errors.memoryLimit}
                            />
                        </Grid>
                    </Grid>
                </Card>
            </Grid>
        </Grid>
    );
};
