import {useNavigate} from "react-router-dom";
import {Box, Button, LinearProgress, Typography} from "@mui/material";
import {AssignmentOutlined, ChevronRight} from "@mui/icons-material";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";

const ROLE_PATHS = {
    student: STUDENT_PATHS.PROBLEMS,
    teacher: TEACHER_PATHS.PROBLEMS,
    admin: ADMIN_PATHS.PROBLEMS
};

const COLOR_MAP = {
    success: "success.main",
    warning: "warning.main",
    error: "error.main"
};

export const DashboardDifficultyCard = ({
    difficultyStats,
    role = "student",
    title
}) => {
    const navigate = useNavigate();
    const isStudent = role === "student";
    const cardTitle = title || (isStudent ? "Phân bổ độ khó bài tập" : "Phân bổ độ khó ngân hàng");
    const targetPath = ROLE_PATHS[role] || STUDENT_PATHS.PROBLEMS;

    const difficultyList = [
        {key: "easy", tagColor: "success", label: "Dễ", stats: difficultyStats?.easy || {solved: 0, total: 0, percentage: 0}},
        {key: "medium", tagColor: "warning", label: "Trung bình", stats: difficultyStats?.medium || {solved: 0, total: 0, percentage: 0}},
        {key: "hard", tagColor: "error", label: "Khó", stats: difficultyStats?.hard || {solved: 0, total: 0, percentage: 0}}
    ];

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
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
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", lg: "center"},
                    gap: 1
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <AssignmentOutlined sx={{color: "primary.main", fontSize: 22, flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700, whiteSpace: "nowrap"}}>
                        {cardTitle}
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(targetPath)}
                    endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        p: 0,
                        minWidth: "auto",
                        whiteSpace: "nowrap",
                        alignSelf: {xs: "flex-start", sm: "auto"},
                        "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                    }}
                >
                    Xem tất cả
                </Button>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 2, flex: 1, justifyContent: "center"}}>
                {difficultyList.map((item) => {
                    const {solved, total, percentage} = item.stats;
                    const percent = percentage !== undefined ? percentage : (total > 0 ? Math.round((solved / total) * 100) : 0);
                    const dotColor = COLOR_MAP[item.tagColor] || "primary.main";

                    return (
                        <Box key={item.key}>
                            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.75}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                    <Box
                                        sx={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: "50%",
                                            backgroundColor: dotColor,
                                            flexShrink: 0
                                        }}
                                    />
                                    <Typography variant="body2" sx={{fontWeight: 600, whiteSpace: "nowrap"}}>
                                        {item.label}
                                    </Typography>
                                </Box>
                                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, whiteSpace: "nowrap"}}>
                                    {solved}/{total} bài ({percent}%)
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={percent}
                                color={item.tagColor}
                                sx={{height: 6, borderRadius: 3}}
                            />
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};