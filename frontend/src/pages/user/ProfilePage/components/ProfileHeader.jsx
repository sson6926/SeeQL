import {useRef} from "react";
import {Avatar, Box, Button, CircularProgress, IconButton, Tooltip, Typography} from "@mui/material";
import {DeleteOutlined, PersonOutlined, PhotoCameraOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

export const ProfileHeader = ({
    user,
    onUploadAvatar,
    onDeleteAvatar,
    isUploadingAvatar = false,
    isDeletingAvatar = false
}) => {
    const fileInputRef = useRef(null);
    const userName = user?.name || "Chưa đặt tên";
    const userEmail = user?.email || "—";
    const roles = user?.roles || [];
    const avatarUrl = user?.avatarUrl || undefined;
    const isBusy = isUploadingAvatar || isDeletingAvatar;
    const canEditAvatar = Boolean(onUploadAvatar);

    const handlePickFile = () => {
        if (isBusy) return;
        fileInputRef.current?.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) {
            onUploadAvatar?.(file);
        }
    };

    return (
        <Box
            sx={{
                p: {xs: 2.5, sm: 3.5},
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                alignItems: {xs: "center", sm: "flex-start"},
                gap: 2.5
            }}
        >
            <Box sx={{position: "relative", flexShrink: 0}}>
                <Avatar
                    src={avatarUrl}
                    alt={userName}
                    sx={{
                        width: 80,
                        height: 80,
                        fontSize: "1.875rem",
                        fontWeight: 700,
                        backgroundColor: "primary.main",
                        color: "primary.contrastText",
                        border: "2px solid",
                        borderColor: "divider",
                        opacity: isBusy ? 0.6 : 1,
                        transition: "opacity 150ms ease"
                    }}
                >
                    {!avatarUrl && (userName ? userName.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 38}} />)}
                </Avatar>

                {isBusy && (
                    <Box
                        sx={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "50%"
                        }}
                    >
                        <CircularProgress size={26} />
                    </Box>
                )}

                {canEditAvatar && (
                    <>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleFileChange}
                            style={{display: "none"}}
                            aria-label="Chọn ảnh đại diện"
                        />
                        <Tooltip title="Đổi ảnh đại diện">
                            <span>
                                <IconButton
                                    size="small"
                                    onClick={handlePickFile}
                                    disabled={isBusy}
                                    aria-label="Đổi ảnh đại diện"
                                    sx={{
                                        position: "absolute",
                                        right: -2,
                                        bottom: -2,
                                        width: 30,
                                        height: 30,
                                        backgroundColor: "background.paper",
                                        border: "1px solid",
                                        borderColor: "divider",
                                        boxShadow: 1,
                                        "&:hover": {
                                            backgroundColor: "action.hover"
                                        }
                                    }}
                                >
                                    <PhotoCameraOutlined sx={{fontSize: 16}} />
                                </IconButton>
                            </span>
                        </Tooltip>
                    </>
                )}
            </Box>

            <Box sx={{textAlign: {xs: "center", sm: "left"}, minWidth: 0, flex: 1}}>
                <Typography variant="h6" sx={{fontWeight: 700, color: "text.primary"}}>
                    {userName}
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                    {userEmail}
                </Typography>

                <Box sx={{display: "flex", flexWrap: "wrap", justifyContent: {xs: "center", sm: "flex-start"}, rowGap: 1.25, columnGap: 0.75, mt: 1.5}}>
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

                {canEditAvatar && (
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: {xs: "center", sm: "flex-start"},
                            gap: 1,
                            mt: 2
                        }}
                    >
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<PhotoCameraOutlined sx={{fontSize: 16}} />}
                            onClick={handlePickFile}
                            disabled={isBusy}
                            sx={{borderRadius: 1.25, textTransform: "none", fontWeight: 600}}
                        >
                            {avatarUrl ? "Đổi ảnh đại diện" : "Tải ảnh đại diện"}
                        </Button>
                        {avatarUrl && onDeleteAvatar && (
                            <Button
                                size="small"
                                color="error"
                                variant="text"
                                startIcon={<DeleteOutlined sx={{fontSize: 16}} />}
                                onClick={onDeleteAvatar}
                                disabled={isBusy}
                                sx={{borderRadius: 1.25, textTransform: "none", fontWeight: 600}}
                            >
                                Gỡ ảnh
                            </Button>
                        )}
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            JPG, PNG hoặc WebP • tối đa 5 MB
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
};
