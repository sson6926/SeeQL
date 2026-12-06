import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {AddOutlined, AssignmentOutlined, EditOutlined} from "@mui/icons-material";
import {TEACHER_PATHS} from "@constants/routePaths.js";
import {DASHBOARD_LIST_MAX_HEIGHT, DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {getDifficultyTagProps, getProblemEditUrl, getStatusTagProps} from "@utils/problem/problemHelpers.js";
import {DashboardProblemItem} from "./DashboardProblemItem.jsx";

export const TeacherRecentProblemsCard = ({recentProblems}) => {
    const navigate = useNavigate();

    const createButton = (
        <Button
            size="small"
            variant="contained"
            startIcon={<AddOutlined sx={{fontSize: "1rem"}} />}
            onClick={() => navigate(TEACHER_PATHS.PROBLEMS_CREATE)}
            sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, boxShadow: "none", py: 0.5, px: 1.5}}
        >
            Tạo bài tập
        </Button>
    );

    return (
        <DashboardCard
            icon={<AssignmentOutlined sx={{color: "success.main", fontSize: 22}} />}
            title="Bài tập biên soạn gần đây"
            viewAllPath={TEACHER_PATHS.PROBLEMS}
            headerAction={createButton}
        >
            {recentProblems === null && <CardEmptyState isError />}
            {recentProblems?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_RECENT_PROBLEMS} />}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.25,
                    maxHeight: DASHBOARD_LIST_MAX_HEIGHT,
                    overflowY: "auto",
                    pr: 0.5
                }}
            >
                {recentProblems?.map((problem) => {
                    const difficulty = getDifficultyTagProps(problem.difficulty);
                    const status = getStatusTagProps(problem.status);
                    return (
                        <DashboardProblemItem
                            key={problem.id}
                            badges={(
                                <>
                                    <TagBadge color={difficulty.color} size="small">{difficulty.label}</TagBadge>
                                    <TagBadge color={status.color} size="small">{problem.statusLabel}</TagBadge>
                                </>
                            )}
                            title={problem.title}
                            actionLabel="Sửa"
                            actionIcon={<EditOutlined sx={{fontSize: "1rem"}} />}
                            onAction={() => navigate(getProblemEditUrl(problem, TEACHER_PATHS.PROBLEMS))}
                            meta={(
                                <Box sx={{display: "flex", flexDirection: "column", gap: 0.25}}>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        Chủ đề: {problem.topic}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        Ngày tạo: {problem.updatedAt}
                                    </Typography>
                                </Box>
                            )}
                        />
                    );
                })}
            </Box>
        </DashboardCard>
    );
};