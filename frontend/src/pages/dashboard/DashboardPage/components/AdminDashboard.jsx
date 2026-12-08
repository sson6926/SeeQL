import {Box, Grid} from "@mui/material";
import {DASHBOARD_ROLES} from "@constants/dashboardConstants.js";
import {AdminUserManagementCard} from "./AdminUserManagementCard.jsx";
import {AdminPeakHoursCard} from "./AdminPeakHoursCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {SubmissionTrendCard} from "./SubmissionTrendCard.jsx";

export const AdminDashboard = ({data}) => {
    const {
        userManagementStats,
        userRoleDistribution,
        submissionTrends,
        peakHours,
        systemContests,
        difficultyStats
    } = data;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <AdminUserManagementCard
                userManagementStats={userManagementStats}
                userRoleDistribution={userRoleDistribution}
            />

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 8}}>
                    <SubmissionTrendCard title="Hoạt động nộp bài toàn hệ thống" submissionTrends={submissionTrends} />
                </Grid>
                <Grid size={{xs: 12, lg: 4}}>
                    <AdminPeakHoursCard peakHours={peakHours} />
                </Grid>
            </Grid>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, lg: 6}}>
                    <DashboardContestsCard contests={systemContests} role={DASHBOARD_ROLES.ADMIN} />
                </Grid>
                <Grid size={{xs: 12, lg: 6}}>
                    <DashboardDifficultyCard difficultyStats={difficultyStats} role={DASHBOARD_ROLES.ADMIN} />
                </Grid>
            </Grid>
        </Box>
    );
};