import {Box, Tab, Tabs, Typography} from "@mui/material";
import {CodeOutlined, PersonOutlined, ShieldOutlined} from "@mui/icons-material";
import {useSearchParams} from "react-router-dom";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {useProfile} from "./useProfile.js";
import {GeneralProfileTab} from "./components/tabs/GeneralProfileTab.jsx";
import {SecuritySessionsTab} from "./components/tabs/SecuritySessionsTab.jsx";
import {SqlPreferencesTab} from "./components/tabs/SqlPreferencesTab.jsx";

const PROFILE_TABS = [
    {value: "general", label: "Hồ sơ", icon: PersonOutlined},
    {value: "security", label: "Bảo mật & Phiên", icon: ShieldOutlined},
    {value: "preferences", label: "SQL & Trình soạn thảo", icon: CodeOutlined}
];

const VALID_TABS = new Set(PROFILE_TABS.map((tab) => tab.value));

export const ProfilePage = () => {
    useDocumentTitle("Cài đặt tài khoản");

    const [searchParams, setSearchParams] = useSearchParams();
    const requestedTab = searchParams.get("tab");
    const activeTab = VALID_TABS.has(requestedTab) ? requestedTab : "general";

    const {
        userProfile,
        isOwnProfile,
        isLoading,
        isError,
        isUpdating,
        isUploadingAvatar,
        isDeletingAvatar,
        isChangingPassword,
        handleSaveProfile,
        handleUploadAvatar,
        handleDeleteAvatar,
        handleChangePassword
    } = useProfile();

    const handleTabChange = (_, nextTab) => {
        if (nextTab === "general") {
            const next = new URLSearchParams(searchParams);
            next.delete("tab");
            setSearchParams(next, {replace: true});
        } else {
            setSearchParams({tab: nextTab}, {replace: true});
        }
    };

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
        <Box sx={{pb: 6, maxWidth: 920, mx: "auto"}}>
            <Box sx={{mb: 2.5}}>
                <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                    {isOwnProfile ? "Cài đặt tài khoản" : "Hồ sơ người dùng"}
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                    {isOwnProfile
                        ? "Quản lý hồ sơ cá nhân, bảo mật đăng nhập và môi trường viết SQL trên SeeQL."
                        : "Chi tiết tài khoản và các quyền hạn được cấp."}
                </Typography>
            </Box>

            {isOwnProfile && (
                <Box
                    sx={{
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        mb: 3
                    }}
                >
                    <Tabs
                        value={activeTab}
                        onChange={handleTabChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        aria-label="Các mục cài đặt tài khoản"
                        sx={{
                            minHeight: 44,
                            "& .MuiTab-root": {
                                minHeight: 44,
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                px: 2
                            }
                        }}
                    >
                        {PROFILE_TABS.map((tab) => {
                            const IconComponent = tab.icon;
                            return (
                                <Tab
                                    key={tab.value}
                                    value={tab.value}
                                    icon={<IconComponent sx={{fontSize: 19}} />}
                                    iconPosition="start"
                                    label={tab.label}
                                />
                            );
                        })}
                    </Tabs>
                </Box>
            )}

            {activeTab === "general" && (
                <GeneralProfileTab
                    userProfile={userProfile}
                    isUpdating={isUpdating}
                    isUploadingAvatar={isUploadingAvatar}
                    isDeletingAvatar={isDeletingAvatar}
                    onSaveProfile={handleSaveProfile}
                    onUploadAvatar={handleUploadAvatar}
                    onDeleteAvatar={handleDeleteAvatar}
                />
            )}

            {isOwnProfile && activeTab === "security" && (
                <SecuritySessionsTab
                    isActive={activeTab === "security"}
                    isChangingPassword={isChangingPassword}
                    onChangePassword={handleChangePassword}
                />
            )}

            {isOwnProfile && activeTab === "preferences" && (
                <SqlPreferencesTab />
            )}
        </Box>
    );
};
