import {Box, Card, Divider, Grid, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getTopicLabel} from "@utils/problem/problemHelpers.js";

export const PreviewGeneralCard = ({title, difficulty, topic, timeLimit, memoryLimit, tags}) => {
    const diffProps = getDifficultyTagProps(difficulty);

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
                        {getTopicLabel(topic)}
                    </Typography>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian chạy tối đa</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{timeLimit} ms</Typography>
                </Grid>

                <Grid size={{xs: 6, sm: 3}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Bộ nhớ tối đa</Typography>
                    <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{memoryLimit} MB</Typography>
                </Grid>

                {tags && (
                    <Grid size={{xs: 12}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>Thẻ phân loại</Typography>
                        <Box sx={{display: "flex", flexWrap: "wrap", gap: 1}}>
                            {tags.split(",").map((t) => t.trim()).filter(Boolean).map((tag, idx) => (
                                <TagBadge key={idx} size="small">
                                    {tag}
                                </TagBadge>
                            ))}
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Card>
    );
};
