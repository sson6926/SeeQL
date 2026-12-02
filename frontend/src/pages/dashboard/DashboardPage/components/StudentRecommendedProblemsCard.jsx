import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {AutoAwesomeOutlined, ChevronRight} from "@mui/icons-material";
import {STUDENT_PATHS} from "@constants/routePaths.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemDetailUrl} from "@utils/problem/problemHelpers.js";

export const StudentRecommendedProblemsCard = ({recommendedProblems = []}) => {
    const navigate = useNavigate();
    const displayProblems = recommendedProblems.slice(0, 5);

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
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", sm: "center"},
                    flexWrap: "wrap",
                    gap: 1
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: {xs: "100%", sm: 200}, flex: "1 1 auto"}}>
                    <AutoAwesomeOutlined sx={{color: "success.main", fontSize: 22, flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Gợi ý bài tập tiếp theo
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(STUDENT_PATHS.PROBLEMS)}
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

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    maxHeight: 275,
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
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 2,
                                flexShrink: 0
                            }}
                        >
                            <Box sx={{minWidth: 0}}>
                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}} noWrap>
                                    {problem.title}
                                </Typography>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                                    <TagBadge color={diffProps.color} size="small">
                                        {diffProps.label}
                                    </TagBadge>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        {problem.topic}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        {problem.solves} lượt giải
                                    </Typography>
                                </Box>
                            </Box>
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={() => navigate(getProblemDetailUrl(problem.id, "/student"))}
                                startIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                                sx={{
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
                                Làm bài
                            </Button>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};