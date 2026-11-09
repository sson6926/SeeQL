import {useNavigate} from "react-router-dom";
import {Box, Button, Grid, LinearProgress, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    AddOutlined,
    ChevronRight,
    EmojiEventsOutlined,
    ManageAccountsOutlined,
    MenuBookOutlined,
    TrendingUpOutlined
} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {ROLE_DEFINITIONS} from "@constants/userRoles.js";

export const AdminUserManagementCard = ({
    userManagementStats = {},
    userRoleDistribution = []
}) => {
    const navigate = useNavigate();
    const totalUsersCount = userManagementStats.totalUsers || 1450;

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%"
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", lg: "center"},
                    mb: 2.5,
                    gap: 1.5
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <ManageAccountsOutlined sx={{color: "primary.main", fontSize: 24, flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700, whiteSpace: "nowrap"}}>
                        Tổng quan người dùng
                    </Typography>
                </Box>

                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                    <Button
                        size="small"
                        variant="contained"
                        color="primary"
                        startIcon={<AddOutlined sx={{fontSize: "1rem"}} />}
                        onClick={() => navigate(ADMIN_PATHS.USERS)}
                        sx={{
                            borderRadius: 1,
                            textTransform: "none",
                            fontWeight: 600,
                            boxShadow: "none",
                            py: 0.5,
                            px: 1.5,
                            fontSize: "0.8125rem",
                            whiteSpace: "nowrap"
                        }}
                    >
                        Thêm người dùng
                    </Button>
                    <Button
                        size="small"
                        onClick={() => navigate(ADMIN_PATHS.USERS)}
                        endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                        sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "0.8125rem",
                            color: "primary.main",
                            py: 0.5,
                            px: {md: 0.5, xs: 0},
                            minWidth: "auto",
                            whiteSpace: "nowrap",
                            "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                        }}
                    >
                        Xem danh sách
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={2.5} sx={{alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 3.5}}>
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 0.75, display: "block", letterSpacing: "0.04em"}}>
                        QUY MÔ NGƯỜI DÙNG
                    </Typography>
                    <Box sx={{display: "flex", alignItems: "baseline", gap: 1, flexWrap: "wrap"}}>
                        <Typography sx={{fontSize: {xs: "2rem", sm: "2.5rem"}, fontWeight: 900, lineHeight: 1, color: "text.primary"}}>
                            {totalUsersCount}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 600, whiteSpace: "nowrap"}}>
                            người dùng
                        </Typography>
                    </Box>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, mt: 1.25, flexWrap: "wrap"}}>
                        <Box
                            sx={(theme) => ({
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 0.5,
                                px: 1,
                                py: 0.35,
                                borderRadius: 0.75,
                                backgroundColor: alpha(theme.palette.success.main, 0.12),
                                color: "success.main",
                                fontWeight: 700,
                                fontSize: "0.75rem",
                                whiteSpace: "nowrap"
                            })}
                        >
                            <TrendingUpOutlined sx={{fontSize: 14}} />
                            +{userManagementStats.newThisWeek || 68} tuần này
                        </Box>
                    </Box>
                </Grid>

                <Grid
                    size={{xs: 12, lg: 5}}
                    sx={{
                        pt: {xs: 2, lg: 0},
                        borderTop: {xs: "1px solid", lg: "none"},
                        borderColor: {xs: "divider"}
                    }}
                >
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 1.25, display: "block", letterSpacing: "0.04em"}}>
                        CƠ CẤU VAI TRÒ HỆ THỐNG
                    </Typography>
                    <Box sx={{display: "flex", flexDirection: "column", gap: 1.25}}>
                        {userRoleDistribution.map((item, index) => {
                            const roleDef = ROLE_DEFINITIONS[item.roleKey] || ROLE_DEFINITIONS.USER;
                            const roleColor = roleDef.color;

                            return (
                                <Box key={index}>
                                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5, gap: 1.5}}>
                                        <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0}}>
                                            <Box
                                                sx={{
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: "50%",
                                                    backgroundColor: `${roleColor}.main`,
                                                    flexShrink: 0
                                                }}
                                            />
                                            <Typography variant="body2" sx={{fontWeight: 600, fontSize: "0.8125rem", whiteSpace: "nowrap"}}>
                                                {item.role}
                                            </Typography>
                                        </Box>
                                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0}}>
                                            {item.count} tài khoản ({item.percentage}%)
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={item.percentage}
                                        sx={(theme) => ({
                                            height: 6,
                                            borderRadius: 3,
                                            backgroundColor: alpha(theme.palette[roleColor].main, 0.15),
                                            "& .MuiLinearProgress-bar": {
                                                borderRadius: 3,
                                                backgroundColor: `${roleColor}.main`
                                            }
                                        })}
                                    />
                                </Box>
                            );
                        })}
                    </Box>
                </Grid>

                <Grid
                    size={{xs: 12, lg: 3.5}}
                    sx={{
                        pt: {xs: 2, lg: 0},
                        borderTop: {xs: "1px solid", lg: "none"},
                        borderColor: {xs: "divider"}
                    }}
                >
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 1.25, display: "block", letterSpacing: "0.04em"}}>
                        HOẠT ĐỘNG THỰC TẾ
                    </Typography>
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: {xs: "column", sm: "row", lg: "column"},
                            gap: 1.25,
                            pl: {lg: 2.5},
                            borderLeft: {lg: "1px solid"},
                            borderColor: {lg: "divider"}
                        }}
                    >
                        <Box
                            onClick={() => navigate(ADMIN_PATHS.SUBMISSIONS)}
                            sx={{
                                flex: 1,
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                p: 1.25,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "action.hover",
                                cursor: "pointer",
                                transition: "all 0.2s ease-in-out",
                                "&:hover": {
                                    borderColor: "info.main",
                                    backgroundColor: "action.selected",
                                    transform: "translateX(2px)"
                                }
                            }}
                        >
                            <MenuBookOutlined sx={{color: "info.main", fontSize: 24, flexShrink: 0}} />
                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block", fontWeight: 500, whiteSpace: "nowrap"}}>
                                    Đang luyện tập
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, whiteSpace: "nowrap"}}>
                                    {userManagementStats.activeLearners || 985} học viên
                                </Typography>
                            </Box>
                            <ChevronRight sx={{color: "text.secondary", fontSize: 18}} />
                        </Box>

                        <Box
                            onClick={() => navigate(ADMIN_PATHS.CONTESTS)}
                            sx={{
                                flex: 1,
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                p: 1.25,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "action.hover",
                                cursor: "pointer",
                                transition: "all 0.2s ease-in-out",
                                "&:hover": {
                                    borderColor: "warning.main",
                                    backgroundColor: "action.selected",
                                    transform: "translateX(2px)"
                                }
                            }}
                        >
                            <EmojiEventsOutlined sx={{color: "warning.main", fontSize: 24, flexShrink: 0}} />
                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block", fontWeight: 500, whiteSpace: "nowrap"}}>
                                    Tham gia kỳ thi
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800, whiteSpace: "nowrap"}}>
                                    {userManagementStats.contestParticipants || 760} thí sinh
                                </Typography>
                            </Box>
                            <ChevronRight sx={{color: "text.secondary", fontSize: 18}} />
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};