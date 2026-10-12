import {useMemo} from "react";
import {Card, Divider, Grid, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getStatusTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const PreviewGeneralCard = ({
    title,
    difficulty,
    topic,
    topicOptions,
    timeLimit,
    memoryLimit,
    questionType,
    status
}) => {
    const diffProps = getDifficultyTagProps(difficulty);
    const statusProps = getStatusTagProps(status);

    const topicName = useMemo(() => {
        if (!topic) return "Chưa chọn";
        if (topicOptions?.length) {
            const found = topicOptions.find((t) => String(t.value) === String(topic));
            if (found && found.label && found.label !== "Chọn chủ đề") return found.label;
        }
        return getTopicLabel(topic);
    }, [topic, topicOptions]);

    return (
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
                Thông tin chung
            </Typography>
            <Divider sx={{mb: 2.5}} />

            <Grid container spacing={2}>
                <Grid size={{xs: 12, sm: 6}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Tiêu đề bài tập</Typography>
                    <Typography variant="body1" sx={{fontWeight: 700, mt: 0.25}}>{title || "Chưa nhập tiêu đề"}</Typography>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>Độ khó</Typography>
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Chủ đề</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                        {topicName}
                    </Typography>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Loại câu hỏi</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                        {questionType === "STORED_PROCEDURE" ? "Thủ tục lưu trữ" : "Viết truy vấn"}
                    </Typography>
                </Grid>

                {status && (
                    <Grid size={{xs: 6, sm: 3}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>Trạng thái</Typography>
                        <TagBadge color={statusProps.color} size="small">
                            {statusProps.textLabel}
                        </TagBadge>
                    </Grid>
                )}

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian chạy tối đa</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{timeLimit || 1000} ms</Typography>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Bộ nhớ tối đa</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{memoryLimit || 128} MB</Typography>
                </Grid>
            </Grid>
        </Card>
    );
};
