import {useNavigate} from "react-router-dom";
import {Box, Grid, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {EmojiEventsOutlined, ManageAccountsOutlined, MenuBookOutlined, TrendingUpOutlined} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {ROLE_DEFINITIONS} from "@constants/userRoles.js";
import {DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";
import {ProgressRow} from "@ui/progress/ProgressRow.jsx";

const SECTION_LABEL_SX = {color: "text.secondary", fontWeight: 700, mb: 1.25, display: "block"};

export const AdminUserManagementCard = ({userManagementStats, userRoleDistribution}) => {
    const navigate = useNavigate();

    return (
        <DashboardCard
            icon={<ManageAccountsOutlined sx={{color: "primary.main", fontSize: 22}} />}
            title="Tổng quan người dùng"
            viewAllPath={ADMIN_PATHS.USERS}
        >
            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, sm: 6, lg: 3}}>
                    <Typography variant="caption" sx={SECTION_LABEL_SX}>
                        Quy mô người dùng
                    </Typography>
                    {!userManagementStats && <CardEmptyState isError />}
                    {userManagementStats && (
                        <>
                            <Box sx={{display: "flex", alignItems: "baseline", gap: 1}}>
                                <Typography sx={{fontSize: {xs: "2rem", sm: "2.5rem"}, fontWeight: 900, lineHeight: 1}}>
                                    {userManagementStats.totalUsers}
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 600}}>
                                    người dùng
                                </Typography>
                            </Box>
                            {userManagementStats.newThisWeek > 0 && (
                                <Box
                                    sx={(theme) => ({
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        mt: 1.25,
                                        px: 1,
                                        py: 0.35,
                                        borderRadius: 0.75,
                                        backgroundColor: alpha(theme.palette.success.main, 0.12),
                                        color: "success.main",
                                        fontWeight: 700,
                                        fontSize: "0.75rem"
                                    })}
                                >
                                    <TrendingUpOutlined sx={{fontSize: 14}} />
                                    {userManagementStats.newThisWeek} tài khoản mới tuần này
                                </Box>
                            )}
                        </>
                    )}
                </Grid>

                <Grid size={{xs: 12, sm: 6, lg: 5}}>
                    <Typography variant="caption" sx={SECTION_LABEL_SX}>
                        Cơ cấu vai trò
                    </Typography>
                    {!userRoleDistribution && <CardEmptyState isError />}
                    {userRoleDistribution?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_ROLES} />}
                    <Box sx={{display: "flex", flexDirection: "column", gap: 1.25}}>
                        {userRoleDistribution?.map((item) => (
                            <ProgressRow
                                key={item.roleKey}
                                label={item.role}
                                valueText={`${item.count} tài khoản (${item.percentage}%)`}
                                percent={item.percentage}
                                color={ROLE_DEFINITIONS[item.roleKey].color}
                            />
                        ))}
                    </Box>
                </Grid>

                <Grid
                    size={{xs: 12, lg: 4}}
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row", lg: "column"},
                        gap: 1.25,
                        pl: {lg: 2.5},
                        borderLeft: {lg: "1px solid"},
                        borderColor: {lg: "divider"}
                    }}
                >
                    {userManagementStats && (
                        <>
                            <StatTile
                                icon={<MenuBookOutlined sx={{color: "info.main", fontSize: 22}} />}
                                label="Học viên luyện tập trong 7 ngày"
                                value={`${userManagementStats.activeLearners} học viên`}
                                onClick={() => navigate(ADMIN_PATHS.SUBMISSIONS)}
                            />
                            <StatTile
                                icon={<EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22}} />}
                                label="Đã tham gia kỳ thi"
                                value={`${userManagementStats.contestParticipants} thí sinh`}
                                onClick={() => navigate(ADMIN_PATHS.CONTESTS)}
                            />
                        </>
                    )}
                </Grid>
            </Grid>
        </DashboardCard>
    );
};