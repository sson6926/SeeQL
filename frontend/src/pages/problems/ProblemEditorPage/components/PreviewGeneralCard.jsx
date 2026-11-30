import {useMemo} from "react";
import {Box, Divider, Grid, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {getDifficultyTagProps, getStatusTagProps, getTopicLabel, getVisibilityTagProps} from "@utils/problem/problemHelpers.js";

export const PreviewGeneralCard = ({
    title,
    difficulty,
    topic,
    topicIds = [],
    tags = "",
    topicOptions,
    timeLimit,
    questionType,
    status,
    visibility,
    supportedDialects = []
}) => {
    const diffProps = getDifficultyTagProps(difficulty);
    const statusProps = getStatusTagProps(status);
    const visProps = getVisibilityTagProps(visibility);

    const topicName = useMemo(() => {
        if (Array.isArray(topicIds) && topicIds.length > 0 && topicOptions?.length) {
            const names = topicIds
                .map((id) => {
                    const found = topicOptions.find((t) => String(t.value) === String(id));
                    return found && found.label && found.label !== "Chọn chủ đề" ? found.label : null;
                })
                .filter(Boolean);
            if (names.length > 0) return names.join(", ");
        }
        if (tags && typeof tags === "string" && tags.trim()) {
            return tags.trim();
        }
        if (!topic) return "Chưa chọn";
        if (topicOptions?.length) {
            const found = topicOptions.find((t) => String(t.value) === String(topic));
            if (found && found.label && found.label !== "Chọn chủ đề") return found.label;
        }
        return getTopicLabel(topic);
    }, [tags, topic, topicIds, topicOptions]);

    return (
        <Box>
            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                Thông tin chung
            </Typography>
            <Divider sx={{mt: 1, mb: 2}} />

            <Grid container spacing={2}>
                <Grid size={{xs: 12}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                        Tiêu đề bài tập
                    </Typography>
                    <Typography variant="body1" sx={{fontWeight: 700, mt: 0.25}}>
                        {title || "Chưa nhập tiêu đề"}
                    </Typography>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                        Chủ đề
                    </Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                        {topicName}
                    </Typography>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                        Loại câu hỏi
                    </Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                        {questionType === "STORED_PROCEDURE" ? "Thủ tục lưu trữ" : "Viết truy vấn"}
                    </Typography>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>
                        Độ khó
                    </Typography>
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                </Grid>

                {status && (
                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>
                            Trạng thái
                        </Typography>
                        <TagBadge color={statusProps.color} size="small">
                            {statusProps.textLabel}
                        </TagBadge>
                    </Grid>
                )}

                {visibility && (
                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Chế độ hiển thị
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "primary.main", mt: 0.25}}>
                            {visProps.textLabel}
                        </Typography>
                    </Grid>
                )}

                <Grid size={{xs: 12, sm: 6}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                        Thời gian chạy tối đa
                    </Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                        {timeLimit || 1000} ms
                    </Typography>
                </Grid>

                {Array.isArray(supportedDialects) && supportedDialects.length > 0 && (
                    <Grid size={{xs: 12}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>
                            Phương ngữ hỗ trợ
                        </Typography>
                        <Box sx={{display: "flex", gap: 0.75, flexWrap: "wrap"}}>
                            {supportedDialects.map((d) => {
                                const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
                                return (
                                    <TagBadge key={d} color="neutral" size="small">
                                        {found?.label || d}
                                    </TagBadge>
                                );
                            })}
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};
