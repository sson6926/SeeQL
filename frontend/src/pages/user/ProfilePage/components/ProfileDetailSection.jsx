import {Box, Grid, Typography} from "@mui/material";
import {AccessTimeOutlined, CalendarTodayOutlined, EmailOutlined, PersonOutlined, SecurityOutlined} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

export const ProfileDetailSection = ({user}) => {
    const userName = user?.name || "Chưa đặt tên";
    const userEmail = user?.email || "—";
    const roles = user?.roles || [];

    return (
        <Box sx={{p: {xs: 2.5, sm: 3.5}}}>
            <Typography variant="subtitle2" sx={{fontWeight: 700, mb: 2, color: "text.primary"}}>
                Thông tin chi tiết
            </Typography>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, sm: 6}}>
                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.5}}>
                        <PersonOutlined sx={{color: "text.secondary", mt: 0.25, fontSize: 20}} />
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Họ và tên
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {userName}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.5}}>
                        <EmailOutlined sx={{color: "text.secondary", mt: 0.25, fontSize: 20}} />
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Địa chỉ Email
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", wordBreak: "break-all"}}>
                                {userEmail}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.5}}>
                        <SecurityOutlined sx={{color: "text.secondary", mt: 0.25, fontSize: 20}} />
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Quyền hạn & Vai trò
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {roles.map((r) => getRoleTagProps(r).label).join(", ") || "Mặc định"}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.5}}>
                        <CalendarTodayOutlined sx={{color: "text.secondary", mt: 0.25, fontSize: 20}} />
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Thời gian tạo tài khoản
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {formatDateTime(user?.createdAt)}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, sm: 6}}>
                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.5}}>
                        <AccessTimeOutlined sx={{color: "text.secondary", mt: 0.25, fontSize: 20}} />
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Cập nhật lần cuối
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {formatDateTime(user?.updatedAt)}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};
