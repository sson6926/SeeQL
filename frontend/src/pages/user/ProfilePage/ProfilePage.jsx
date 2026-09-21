import {lazy, Suspense} from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    CircularProgress,
    Divider,
    Typography
} from "@mui/material";
import {Grid} from "@mui/material";
import {
    AccessTimeOutlined,
    CalendarTodayOutlined,
    EditOutlined,
    EmailOutlined,
    PersonOutlined,
    SecurityOutlined
} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getRoleTagProps} from "@utils/user/userHelpers.js";
import {useProfile} from "./useProfile.js";

const EditUserDialog = lazy(() => import("@ui/modal/EditUserDialog.jsx"));

export const ProfilePage = () => {
    const {
        userProfile,
        isOwnProfile,
        isLoading,
        isError,
        editDialog,
        isUpdating,
        handleSaveProfile
    } = useProfile();

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: 300}}>
                <CircularProgress size={36} />
            </Box>
        );
    }

    if (isError || !userProfile) {
        return (
            <Box sx={{textAlign: "center", py: 8}}>
                <Typography variant="h6" sx={{color: "text.secondary", fontWeight: 600}}>
                    Không tìm thấy thông tin người dùng.
                </Typography>
            </Box>
        );
    }

    const userName = userProfile.name || "Chưa đặt tên";
    const userEmail = userProfile.email || "—";
    const roles = userProfile.roles || [];

    return (
        <Box sx={{pb: 6, maxWidth: 840, mx: "auto"}}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 3
                }}
            >
                <Box>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        {isOwnProfile ? "Thông tin cá nhân" : "Hồ sơ người dùng"}
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {isOwnProfile
                            ? "Xem và quản lý thông tin tài khoản của bạn trên SeeQL."
                            : "Chi tiết tài khoản và các quyền hạn được cấp."}
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<EditOutlined />}
                    onClick={() => editDialog.openDialog(userProfile)}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        flexShrink: 0
                    }}
                >
                    Chỉnh sửa
                </Button>
            </Box>

            <Card
                elevation={0}
                sx={{
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden"
                }}
            >
                <Box
                    sx={{
                        p: {xs: 2.5, sm: 3.5},
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        alignItems: {xs: "center", sm: "flex-start"},
                        gap: 2.5,
                        borderBottom: "1px solid",
                        borderColor: "divider"
                    }}
                >
                    <Avatar
                        sx={{
                            width: 72,
                            height: 72,
                            fontSize: "1.75rem",
                            fontWeight: 700,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText"
                        }}
                    >
                        {userName ? userName.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 36}} />}
                    </Avatar>

                    <Box sx={{textAlign: {xs: "center", sm: "left"}, minWidth: 0, flex: 1}}>
                        <Typography variant="h6" sx={{fontWeight: 700, color: "text.primary"}}>
                            {userName}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                            {userEmail}
                        </Typography>

                        <Box sx={{display: "flex", flexWrap: "wrap", justifyContent: {xs: "center", sm: "flex-start"}, gap: 0.75, mt: 1.5}}>
                            {roles.length > 0 ? (
                                roles.map((role) => {
                                    const tagProps = getRoleTagProps(role);
                                    return (
                                        <TagBadge key={role} color={tagProps.color} size="small">
                                            {tagProps.label}
                                        </TagBadge>
                                    );
                                })
                            ) : (
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    Chưa phân vai trò
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </Box>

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
                                        {formatDateTime(userProfile.createdAt)}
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
                                        {formatDateTime(userProfile.updatedAt)}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </Card>

            <Suspense fallback={null}>
                {editDialog.isOpen && (
                    <EditUserDialog
                        open={editDialog.isOpen}
                        onClose={editDialog.closeDialog}
                        onConfirm={(userId, formData) => handleSaveProfile(userId, formData)}
                        user={editDialog.data || userProfile}
                        loading={isUpdating}
                    />
                )}
            </Suspense>
        </Box>
    );
};
