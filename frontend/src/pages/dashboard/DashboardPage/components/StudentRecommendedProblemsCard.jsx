import {useNavigate} from "react-router-dom";
import {Typography} from "@mui/material";
import {AutoAwesomeOutlined, ChevronRight} from "@mui/icons-material";
import {STUDENT_PATHS} from "@constants/routePaths.js";
import {DASHBOARD_LIST_LIMITS, DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {getDifficultyTagProps, getProblemDetailUrl} from "@utils/problem/problemHelpers.js";
import {DashboardProblemItem} from "./DashboardProblemItem.jsx";

export const StudentRecommendedProblemsCard = ({recommendedProblems}) => {
    const navigate = useNavigate();

    return (
        <DashboardCard
            icon={<AutoAwesomeOutlined sx={{color: "success.main", fontSize: 22}} />}
            title="Gợi ý bài tập tiếp theo"
            viewAllPath={STUDENT_PATHS.PROBLEMS}
        >
            {recommendedProblems === null && <CardEmptyState isError />}
            {recommendedProblems?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_RECOMMENDATIONS} />}
            {recommendedProblems?.slice(0, DASHBOARD_LIST_LIMITS.PROBLEMS).map((problem) => {
                const difficulty = getDifficultyTagProps(problem.difficulty);
                return (
                    <DashboardProblemItem
                        key={problem.id}
                        title={problem.title}
                        actionLabel="Làm bài"
                        actionIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                        onAction={() => navigate(getProblemDetailUrl(problem, STUDENT_PATHS.PROBLEMS))}
                        meta={(
                            <>
                                <TagBadge color={difficulty.color} size="small">{difficulty.label}</TagBadge>
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    {problem.topic}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    {problem.solves} lượt giải
                                </Typography>
                            </>
                        )}
                    />
                );
            })}
        </DashboardCard>
    );
};