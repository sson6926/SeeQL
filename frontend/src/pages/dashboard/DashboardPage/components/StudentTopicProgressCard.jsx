import {useNavigate} from "react-router-dom";
import {Box, Button, LinearProgress, Typography} from "@mui/material";
import {CategoryOutlined, ChevronRight} from "@mui/icons-material";
import {STUDENT_PATHS} from "@constants/routePaths.js";

export const StudentTopicProgressCard = ({topicProgress}) => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                p: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <CategoryOutlined sx={{color: "primary.main", fontSize: 22}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Tiến độ theo chủ đề
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(STUDENT_PATHS.TOPICS)}
                    endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        p: 0,
                        minWidth: "auto",
                        "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                    }}
                >
                    Xem tất cả
                </Button>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 1.75, flex: 1, justifyContent: "center"}}>
                {topicProgress.map((topic) => {
                    const percent = Math.round((topic.solved / topic.total) * 100);
                    return (
                        <Box key={topic.id}>
                            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                                    <CategoryOutlined sx={{color: "primary.main", fontSize: 18}} />
                                    <Typography variant="body2" sx={{fontWeight: 600}}>
                                        {topic.title}
                                    </Typography>
                                </Box>
                                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                    {topic.solved}/{topic.total} bài ({percent}%)
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={percent}
                                color="primary"
                                sx={{
                                    height: 6,
                                    borderRadius: 1,
                                    backgroundColor: "action.hover"
                                }}
                            />
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};