import {Box, Grid} from "@mui/material";
import {DASHBOARD_ROLES} from "@constants/dashboardConstants.js";
import {StudentStreakCard} from "./StudentStreakCard.jsx";
import {StudentRecommendedProblemsCard} from "./StudentRecommendedProblemsCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {StudentTopicProgressCard} from "./StudentTopicProgressCard.jsx";
import {ActivityHeatmap} from "./ActivityHeatmap.jsx";

export const StudentDashboard = ({data}) => {
    const {
        streak,
        difficultyStats,
        upcomingContests,
        recommendedProblems,
        topicProgress
    } = data;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <StudentStreakCard streak={streak} />

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 7}}>
                    <StudentRecommendedProblemsCard recommendedProblems={recommendedProblems} />
                </Grid>
                <Grid size={{xs: 12, lg: 5}}>
                    <DashboardContestsCard contests={upcomingContests} role={DASHBOARD_ROLES.STUDENT} />
                </Grid>
            </Grid>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 4}}>
                    <DashboardDifficultyCard difficultyStats={difficultyStats} role={DASHBOARD_ROLES.STUDENT} />
                </Grid>
                <Grid size={{xs: 12, lg: 8}}>
                    <StudentTopicProgressCard topicProgress={topicProgress} />
                </Grid>
            </Grid>

            <ActivityHeatmap />
        </Box>
    );
};