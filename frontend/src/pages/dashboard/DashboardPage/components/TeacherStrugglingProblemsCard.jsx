import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {AssignmentLateOutlined, ChevronRight, WarningAmberOutlined} from "@mui/icons-material";
import {TEACHER_PATHS} from "@constants/routePaths.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemEditUrl} from "@utils/problem/problemHelpers.js";

export const TeacherStrugglingProblemsCard = ({strugglingProblems = []}) => {
    const navigate = useNavigate();
    const displayProblems = strugglingProblems.slice(0, 5);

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
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <AssignmentLateOutlined sx={{color: "error.main", fontSize: 22}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Bài tập học viên hay sai nhiều
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(TEACHER_PATHS.PROBLEMS)}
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

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    maxHeight: 340,
                    overflowY: "auto",
                    pr: 0.5,
                    "&::-webkit-scrollbar": {width: 4},
                    "&::-webkit-scrollbar-track": {backgroundColor: "transparent"},
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "rgba(148, 163, 184, 0.3)",
                        borderRadius: 99,
                        "&:hover": {backgroundColor: "rgba(148, 163, 184, 0.6)"}
                    }
                }}
            >
                {displayProblems.map((problem) => {
                    const diffProps = getDifficultyTagProps(problem.difficulty);
                    return (
                        <Box
                            key={problem.id}
                            sx={{
                                p: 1.75,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                display: "flex",
                                flexDirection: {xs: "column", sm: "row"},
                                justifyContent: "space-between",
                                alignItems: {xs: "flex-start", sm: "center"},
                                gap: 1.5,
                                flexShrink: 0
                            }}
                        >
                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.75}}>
                                    {problem.title}
                                </Typography>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                                    <TagBadge color={diffProps.color} size="small">
                                        {diffProps.label}
                                    </TagBadge>
                                    <Typography variant="caption" sx={{color: "error.main", fontWeight: 700}}>
                                        Tỷ lệ đạt {problem.passRate}%
                                    </Typography>
                                    {problem.topic && (
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            {problem.topic}
                                        </Typography>
                                    )}
                                    {problem.commonError && (
                                        <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                                            <WarningAmberOutlined sx={{fontSize: "0.95rem", color: "warning.main", flexShrink: 0}} />
                                            <Typography variant="caption" sx={{color: "warning.main"}}>
                                                {problem.commonError}
                                            </Typography>
                                        </Box>
                                    )}
                                </Box>
                            </Box>

                            <Button
                                size="small"
                                variant="outlined"
                                onClick={() => navigate(getProblemEditUrl(problem, TEACHER_PATHS.PROBLEMS_EDIT))}
                                startIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                                sx={{
                                    alignSelf: {xs: "flex-end", sm: "center"},
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    borderColor: "divider",
                                    color: "text.primary",
                                    px: 1.5,
                                    py: 0.5,
                                    flexShrink: 0,
                                    "&:hover": {
                                        borderColor: "text.secondary",
                                        backgroundColor: "action.hover"
                                    }
                                }}
                            >
                                Xem bài
                            </Button>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};
