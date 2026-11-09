import {Box, Grid} from "@mui/material";
import {AdminUserManagementCard} from "./AdminUserManagementCard.jsx";
import {DashboardDifficultyCard} from "./DashboardDifficultyCard.jsx";
import {DashboardContestsCard} from "./DashboardContestsCard.jsx";
import {AdminAuditLogsCard} from "./AdminAuditLogsCard.jsx";
import {AdminTrafficAndSubmissionsCard} from "./AdminTrafficAndSubmissionsCard.jsx";

export const AdminDashboard = ({data}) => {
    const {
        userManagementStats,
        userRoleDistribution,
        recentAuditLogs,
        submissionTrends,
        peakHours,
        systemContests,
        difficultyStats
    } = data;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            {/* Hàng 1: Thẻ điều hành hệ thống hợp nhất */}
            <AdminUserManagementCard
                userManagementStats={userManagementStats}
                userRoleDistribution={userRoleDistribution}
            />

            {/* Hàng 2: Kỳ thi toàn hệ thống và Phân bổ ngân hàng đề trong 1 hàng duy nhất */}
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

            {/* Hàng 3: Hoạt động nộp bài và lưu lượng kết hợp Nhật ký hoạt động */}
            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 8}}>
                    <AdminTrafficAndSubmissionsCard
                        submissionTrends={submissionTrends}
                        peakHours={peakHours}
                    />
                </Grid>
                <Grid size={{xs: 12, lg: 4}}>
                    <AdminAuditLogsCard recentAuditLogs={recentAuditLogs} />
                </Grid>
            </Grid>
        </Box>
    );
};