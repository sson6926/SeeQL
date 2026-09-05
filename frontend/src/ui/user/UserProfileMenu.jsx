import { useState } from "react";
import { Avatar, Box, Divider, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import { KeyboardArrowDown as ArrowDownIcon } from "@mui/icons-material";

export const UserProfileMenu = ({
    userName = "Nguyễn Văn A",
    userRole = "ADMIN",
    userEmail = "admin@seeql.dev",
    avatarSrc = "/avatar-placeholder.png",
    onLogout,
    ...props
}) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogoutClick = () => {
        handleClose();
        if (onLogout) onLogout();
    };

    return (
        <Box {...props}>
            <IconButton
                onClick={handleOpen}
                size="small"
                aria-label="user profile menu"
                aria-controls="user-profile-menu"
                aria-haspopup="true"
                sx={{
                    p: 0,
                    border: "2px solid",
                    borderColor: Boolean(anchorEl) ? "primary.main" : "transparent"
                }}
            >
                <Avatar sx={{ width: 32, height: 32 }} src={avatarSrc} alt={userName} />
            </IconButton>

            <Menu
                id="user-profile-menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                onClick={handleClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
                <MenuItem onClick={handleClose}>
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{userName}</Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>{userEmail}</Typography>
                    </Box>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleClose}>Profile</MenuItem>
                <MenuItem onClick={handleClose}>Settings</MenuItem>
                <Divider />
                <MenuItem onClick={handleLogoutClick}>Logout</MenuItem>
            </Menu>
        </Box>
    );
};
