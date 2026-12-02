import {Box, Grid} from "@mui/material";
import {StudentStreakCard} from "./StudentStreakCard.jsx";
import {StudentRecommendedProblemsCard} from "./StudentRecommendedProblemsCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {StudentTopicProgressCard} from "./StudentTopicProgressCard.jsx";
import {ActivityHeatmap} from "./ActivityHeatmap.jsx";

export const StudentDashboard = ({data, activityYear, onActivityYearChange}) => {
    const {
        streak,
        difficultyStats,
        upcomingContests,
        recommendedProblems,
        heatmapWeeks,
        heatmapDataByYear,
        topicProgress
    } = data;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <Box>
                <StudentStreakCard streak={streak} />
            </Box>

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 7}}>
                    <StudentRecommendedProblemsCard recommendedProblems={recommendedProblems} />
                </Grid>
                <Grid size={{xs: 12, lg: 5}}>
                    <DashboardContestsCard contests={upcomingContests} role="student" />
                </Grid>
            </Grid>

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 4}}>
                    <DashboardDifficultyCard difficultyStats={difficultyStats} role="student" />
                </Grid>
                <Grid size={{xs: 12, lg: 8}}>
                    <StudentTopicProgressCard topicProgress={topicProgress} />
                </Grid>
            </Grid>

            <Box>
                <ActivityHeatmap
                    weeks={heatmapWeeks}
                    dataByYear={heatmapDataByYear}
                    selectedYear={activityYear}
                    onYearChange={onActivityYearChange}
                />
            </Box>
        </Box>
    );
};