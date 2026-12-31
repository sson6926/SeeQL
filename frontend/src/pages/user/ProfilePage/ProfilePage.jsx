import {Suspense} from "react";
import {Box, Button, Card, Stack, Typography} from "@mui/material";
import {EditOutlined} from "@mui/icons-material";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {useProfile} from "./useProfile.js";
import {ProfileHeader} from "./components/ProfileHeader.jsx";
import {ProfileActivityCard} from "./components/ProfileActivityCard.jsx";
import {ChangePasswordCard} from "./components/ChangePasswordCard.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

const EditUserDialog = lazyNamed(() => import("@ui/modal/EditUserDialog.jsx"), "EditUserDialog");

export const ProfilePage = () => {
    useDocumentTitle("Hồ sơ cá nhân");

    const {
        userProfile,
        isOwnProfile,
        isLoading,
        isError,
        editDialog,
        isUpdating,
        isUploadingAvatar,
        isDeletingAvatar,
        isChangingPassword,
        handleSaveProfile,
        handleUploadAvatar,
        handleDeleteAvatar,
        handleChangePassword
    } = useProfile();

    if (isLoading) {
        return null;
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

    return (
        <Box sx={{pb: 6, maxWidth: 840, mx: "auto"}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", sm: "center"},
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
                    variant="contained"
                    startIcon={<EditOutlined />}
                    onClick={() => editDialog.openDialog(userProfile)}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none"
                    }}
                >
                    Chỉnh sửa
                </Button>
            </Box>

            <Stack spacing={2.5}>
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
                    <ProfileHeader
                        user={userProfile}
                        onUploadAvatar={handleUploadAvatar}
                        onDeleteAvatar={handleDeleteAvatar}
                        isUploadingAvatar={isUploadingAvatar}
                        isDeletingAvatar={isDeletingAvatar}
                    />
                </Card>

                <ProfileActivityCard user={userProfile} />

                {isOwnProfile && (
                    <ChangePasswordCard
                        onConfirm={handleChangePassword}
                        loading={isChangingPassword}
                    />
                )}
            </Stack>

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
