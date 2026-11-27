import {useMemo} from "react";
import {Box, Button, Card, Grid, Typography} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormMultiSelect} from "@ui/form/FormMultiSelect.jsx";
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
        markdownContent = "",
        visibility = "PUBLIC",
        supportedDialects = ["MYSQL"]
    } = formData;

    const availableTopics = useMemo(() => {
        const raw = topicOptions.length > 0 ? topicOptions : PROBLEM_TOPICS;
        return raw.filter((item) => item && item.value !== "");
    }, [topicOptions]);

    const selectedTopicValues = useMemo(() => {
        if (Array.isArray(topicIds) && topicIds.length > 0) {
            return topicIds.map((id) => String(id));
        }
        return topic ? [String(topic)] : [];
    }, [topic, topicIds]);

    const handleTitleChange = (val) => {
        const currentAutoSlug = toSlug(title);
        updateField("title", val);
        if (!slug || slug.trim() === "" || slug === currentAutoSlug) {
            updateField("slug", toSlug(val));
        }
    };

    const handleTopicsChange = (nextValues) => {
        const nextIds = (Array.isArray(nextValues) ? nextValues : [])
            .map((val) => {
                const num = Number(val);
                return !isNaN(num) && num > 0 ? num : val;
            })
            .filter(Boolean);
        updateField("topicIds", nextIds);
        updateField("topic", nextIds[0] ? String(nextIds[0]) : "");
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
        <Grid
            container
            spacing={3}
            sx={{
                flex: 1,
                minHeight: 0,
                height: {xs: "auto", lg: "100%"},
                alignItems: "stretch"
            }}
        >
            <Grid
                size={{xs: 12, lg: 7}}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: {xs: 480, lg: 0},
                    height: {xs: 520, lg: "100%"}
                }}
            >
                <MarkdownEditorCard
                    value={markdownContent}
                    onChange={(val) => updateField("markdownContent", val || "")}
                    sx={{flex: 1, minHeight: 0, height: "100%", maxHeight: "100%", display: "flex", flexDirection: "column"}}
                />
            </Grid>

            <Grid
                size={{xs: 12, lg: 5}}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: {xs: "auto", lg: 0},
                    height: {xs: "auto", lg: "100%"}
                }}
            >
                <Card
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        height: "100%",
                        maxHeight: {xs: "none", lg: "100%"},
                        overflowY: {xs: "visible", lg: "auto"},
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
                            <FormMultiSelect
                                label="Chủ đề"
                                options={availableTopics}
                                value={selectedTopicValues}
                                onChange={handleTopicsChange}
                                placeholder="Chọn một hoặc nhiều chủ đề..."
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
                                                boxShadow: "none",
                                                ...(!isSelected ? {borderColor: "divider", color: "text.primary"} : {})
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
                    </Grid>
                </Card>
            </Grid>
        </Grid>
    );
};
