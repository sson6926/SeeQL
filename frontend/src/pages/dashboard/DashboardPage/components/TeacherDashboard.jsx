import {Box, Grid} from "@mui/material";
import {DASHBOARD_ROLES} from "@constants/dashboardConstants.js";
import {TeacherRecentProblemsCard} from "./TeacherRecentProblemsCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {TeacherSubmissionErrorsCard} from "./TeacherSubmissionErrorsCard.jsx";
import {TeacherStrugglingProblemsCard} from "./TeacherStrugglingProblemsCard.jsx";
import {SubmissionTrendCard} from "./SubmissionTrendCard.jsx";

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
            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 7}}>
                    <TeacherRecentProblemsCard recentProblems={recentProblems} />
                </Grid>
                <Grid size={{xs: 12, lg: 5}}>
                    <DashboardContestsCard contests={contests} role={DASHBOARD_ROLES.TEACHER} />
                </Grid>
            </Grid>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 5}}>
                    <DashboardDifficultyCard difficultyStats={difficultyStats} role={DASHBOARD_ROLES.TEACHER} />
                </Grid>
                <Grid size={{xs: 12, lg: 7}}>
                    <TeacherSubmissionErrorsCard submissionErrors={submissionErrors} />
                </Grid>
            </Grid>

            <SubmissionTrendCard title="Xu hướng nộp bài của học viên" submissionTrends={submissionTrends} />
            <TeacherStrugglingProblemsCard strugglingProblems={strugglingProblems} />
        </Box>
    );
};