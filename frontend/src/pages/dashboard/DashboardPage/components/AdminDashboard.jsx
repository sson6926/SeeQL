import {Box, Grid} from "@mui/material";
import {AdminUserManagementCard} from "./AdminUserManagementCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {AdminTrafficAndSubmissionsCard} from "./AdminTrafficAndSubmissionsCard.jsx";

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

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 6}}>
                    <DashboardContestsCard
                        contests={systemContests}
                        role="admin"
                        title="Kỳ thi đang và sắp diễn ra"
                    />
                </Grid>
                <Grid size={{xs: 12, lg: 6}}>
                    <DashboardDifficultyCard
                        difficultyStats={difficultyStats}
                        role="admin"
                        title="Phân bổ độ khó bài tập"
                    />
                </Grid>
            </Grid>

            <AdminTrafficAndSubmissionsCard
                submissionTrends={submissionTrends}
                peakHours={peakHours}
            />
        </Box>
    );
};