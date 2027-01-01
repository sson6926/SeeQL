import {useState} from "react";
import {Link} from "react-router-dom";
import {Avatar, Box, Divider, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AccountCircleOutlined, FeedbackOutlined, HelpOutlineOutlined, Logout} from "@mui/icons-material";
import {PROFILE_PATH} from "@constants/routePaths.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getRoleTagProps} from "@utils/user/userHelpers.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useLogout} from "@hooks/auth/useLogout.js";

const NAV_ITEMS = [
    {to: PROFILE_PATH, icon: AccountCircleOutlined, label: "Thông tin cá nhân"},
    {to: null, icon: HelpOutlineOutlined, label: "Hướng dẫn sử dụng"},
    {to: null, icon: FeedbackOutlined, label: "Góp ý"}
];

export const UserProfileMenu = (props) => {
    const {user} = useAuth();
    const {handleLogout, loading} = useLogout();
    const [anchorEl, setAnchorEl] = useState(null);

    const userName = user?.name || "Người dùng";
    const userEmail = user?.email || "";
    const avatarSrc = user?.avatarUrl || user?.avatar || undefined;
    const userInitial = (userName.trim().charAt(0) || "U").toUpperCase();
    const userRoles = Array.isArray(user?.roles) && user.roles.length > 0
        ? user.roles
        : (user?.activeRole ? [user.activeRole] : ["USER"]);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);
    const handleLogoutClick = () => {
        handleClose();
        handleLogout();
    };

    return (
        <Box {...props}>
            <IconButton
                onClick={handleOpen}
                size="small"
                aria-label="user profile menu"
                aria-controls="user-profile-menu"
                aria-haspopup="true"
                sx={{p: 0, border: "2px solid", borderColor: "transparent", display: "flex", alignItems: "center"}}
            >
                <Avatar
                    src={avatarSrc}
                    alt={userName}
                    sx={{
                        width: 30,
                        height: 30,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        bgcolor: (theme) => (theme.palette.mode === "dark" ? "grey.800" : "grey.200"),
                        color: (theme) => (theme.palette.mode === "dark" ? "#ffffff" : "#000000")
                    }}
                >
                    {!avatarSrc ? userInitial : null}
                </Avatar>
            </IconButton>

            <Menu
                id="user-profile-menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                onClick={handleClose}
                transformOrigin={{horizontal: "right", vertical: "top"}}
                anchorOrigin={{horizontal: "right", vertical: "bottom"}}
                slotProps={{
                    paper: {
                        sx: {
                            minWidth: 230,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            boxShadow: (theme) => theme.palette.mode === "dark" ? "0 10px 30px rgba(0,0,0,0.5)" : "0 10px 30px rgba(0,0,0,0.08)",
                            mt: 1
                        }
                    }
                }}
            >
                <Box sx={{px: 2, py: 1.5}}>
                    <Typography variant="subtitle2" sx={{fontWeight: 600, lineHeight: 1.2}}>
                        {userName}
                    </Typography>
                    {userEmail && (
                        <Typography variant="caption" sx={{color: "text.secondary", wordBreak: "break-all", display: "block", mt: 0.25}}>
                            {userEmail}
                        </Typography>
                    )}
                    <Box sx={{display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1.5, mb:0.75}}>
                        {userRoles.map((role, index) => {
                            const normalizedRole = String(role).replace(/^ROLE_/i, "").toUpperCase();
                            const tagProps = getRoleTagProps(normalizedRole === "STUDENT" ? "USER" : normalizedRole);

                            return (
                                <TagBadge
                                    key={index}
                                    color={tagProps.color}
                                    size="small"
                                    sx={{px: 0.75, py: 0.15, borderRadius: 0.75, "& .MuiTypography-root": {fontSize: "0.6875rem", lineHeight: 1.1}}}
                                >
                                    {tagProps.label}
                                </TagBadge>
                            );
                        })}
                    </Box>
                </Box>
                <Divider />

                {NAV_ITEMS.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                        <MenuItem key={idx} component={item.to ? Link : "li"} to={item.to} onClick={handleClose} sx={{py: 1, px: 2}}>
                            <ListItemIcon sx={{minWidth: 32}}>
                                <IconComponent fontSize="small" />
                            </ListItemIcon>
                            <ListItemText>
                                <Typography variant="body2">{item.label}</Typography>
                            </ListItemText>
                        </MenuItem>
                    );
                })}

                <Divider />

                <MenuItem
                    onClick={handleLogoutClick}
                    disabled={loading}
                    sx={(theme) => ({
                        py: 1,
                        px: 2,
                        color: theme.palette.mode === "dark" ? theme.palette.error.light : theme.palette.error.main,
                        "&:hover": {backgroundColor: alpha(theme.palette.error.main, theme.palette.mode === "dark" ? 0.16 : 0.08)}
                    })}
                >
                    <ListItemIcon sx={{minWidth: 32, color: "inherit"}}>
                        <Logout fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "inherit"}}>
                            Đăng xuất
                        </Typography>
                    </ListItemText>
                </MenuItem>
            </Menu>
        </Box>
    );
};