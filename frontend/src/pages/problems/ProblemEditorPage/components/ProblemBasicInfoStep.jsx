import {Box, Button, Card, Grid, Typography} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {MarkdownEditorCard} from "@ui/editor/markdown/MarkdownEditorCard.jsx";
import {AVAILABLE_DIALECTS, VISIBILITY_OPTIONS} from "@constants/problemConstants.js";
import {PROBLEM_DIFFICULTIES, PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";
import {toSlug} from "@utils/string/stringHelpers.js";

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
        markdownContent = "",
        visibility = "PUBLIC",
        supportedDialects = ["MYSQL"]
    } = formData;

    const availableTopics = topicOptions.length > 0 ? topicOptions : PROBLEM_TOPICS;
    const isSlugLocked = isEditMode || Boolean(formData.id);

    const handleTitleChange = (val) => {
        updateField("title", val);
        if (!isSlugLocked && (!slug || slug.trim() === "")) {
            updateField("slug", toSlug(val));
        }
    };

    const handleTopicChange = (val) => {
        updateField("topic", val);
        const selectedId = Number(val);
        if (!isNaN(selectedId) && selectedId > 0) {
            updateField("topicIds", [selectedId]);
        } else {
            updateField("topicIds", []);
        }
    };

    const handleToggleDialect = (val) => {
        const current = Array.isArray(supportedDialects) && supportedDialects.length > 0 ? supportedDialects : ["MYSQL"];
        let next;
        if (current.includes(val)) {
            if (current.length === 1) return;
            next = current.filter((d) => d !== val);
        } else {
            next = [...current, val];
        }
        updateField("supportedDialects", next);
    };

    return (
        <Grid container spacing={3} alignItems="stretch">
            <Grid size={{xs: 12, md: 7}} sx={{display: "flex", flexDirection: "column", minHeight: 0}}>
                <MarkdownEditorCard
                    value={markdownContent}
                    onChange={(val) => updateField("markdownContent", val || "")}
                    sx={{flex: 1, minHeight: 0, height: "100%", display: "flex", flexDirection: "column"}}
                />
                {errors.markdownContent && (
                    <Typography variant="caption" sx={{color: "error.main", mt: 0.75, ml: 0.5}}>
                        {errors.markdownContent}
                    </Typography>
                )}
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
                                disabled={isSlugLocked}
                                onChange={(e) => updateField("slug", e.target.value)}
                                error={Boolean(errors.slug)}
                                helperText={errors.slug || (isSlugLocked ? "Đường dẫn định danh không thể thay đổi sau khi tạo bài tập." : undefined)}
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

                        <Grid size={12}>
                            <Typography variant="body2" sx={{fontWeight: 600, mb: 1, color: "text.primary"}}>
                                Phương ngữ hỗ trợ
                            </Typography>
                            <Box sx={{display: "flex", gap: 1, flexWrap: "wrap"}}>
                                {AVAILABLE_DIALECTS.map((item) => {
                                    const isSelected = (supportedDialects || []).includes(item.value);
                                    return (
                                        <Button
                                            key={item.value}
                                            variant={isSelected ? "contained" : "outlined"}
                                            color={isSelected ? "primary" : "inherit"}
                                            size="small"
                                            onClick={() => handleToggleDialect(item.value)}
                                            sx={{
                                                fontWeight: 600,
                                                borderRadius: 1,
                                                textTransform: "none",
                                                minWidth: 96,
                                                py: 0.75,
                                                boxShadow: "none"
                                            }}
                                        >
                                            {item.label}
                                        </Button>
                                    );
                                })}
                            </Box>
                            {errors.supportedDialects && (
                                <Typography variant="caption" sx={{color: "error.main", mt: 0.5, display: "block"}}>
                                    {errors.supportedDialects}
                                </Typography>
                            )}
                        </Grid>

                        <Grid size={12}>
                            <FormSelect
                                label="Chế độ hiển thị"
                                required
                                value={visibility}
                                onChange={(e) => updateField("visibility", e.target.value)}
                                options={VISIBILITY_OPTIONS}
                                description="Bài tập chỉ cho kỳ thi sẽ không xuất hiện trong danh sách bài tập công khai."
                                descriptionPosition="top"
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
