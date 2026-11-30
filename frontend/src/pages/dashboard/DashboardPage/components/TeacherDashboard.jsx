import {Box, Grid} from "@mui/material";
import {TeacherRecentProblemsCard} from "./TeacherRecentProblemsCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {TeacherSubmissionErrorsCard} from "./TeacherSubmissionErrorsCard.jsx";
import {TeacherStrugglingProblemsCard} from "./TeacherStrugglingProblemsCard.jsx";
import {TeacherSubmissionTrendCard} from "./TeacherSubmissionTrendCard.jsx";

export const TeacherDashboard = ({data}) => {
    const {
        recentProblems,
        contests,
        difficultyStats,
        submissionErrors,
        strugglingProblems,
        submissionTrends
    } = data;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 7}}>
                    <TeacherRecentProblemsCard recentProblems={recentProblems} />
                </Grid>
                <Grid size={{xs: 12, lg: 5}}>
                    <DashboardContestsCard contests={contests} role="teacher" />
                </Grid>
            </Grid>

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 4}}>
                    <DashboardDifficultyCard difficultyStats={difficultyStats} role="teacher" />
                </Grid>
                <Grid size={{xs: 12, lg: 8}}>
                    <TeacherSubmissionErrorsCard submissionErrors={submissionErrors} />
                </Grid>
            </Grid>

            <Box>
                <TeacherStrugglingProblemsCard strugglingProblems={strugglingProblems} />
            </Box>

            <Box>
                <TeacherSubmissionTrendCard submissionTrends={submissionTrends} />
            </Box>
        </Box>
    );
};