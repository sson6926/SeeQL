import {useState} from "react";
import {Link} from "react-router-dom";
import {Avatar, Box, Divider, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AccountCircleOutlined, FeedbackOutlined, HelpOutlineOutlined, Logout} from "@mui/icons-material";
import {PROFILE_PATH} from "@constants/routePaths.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useLogout} from "@hooks/auth/useLogout.js";

export const UserProfileMenu = (props) => {
    const {user} = useAuth();
    const {handleLogout, loading} = useLogout();
    const [anchorEl, setAnchorEl] = useState(null);

    const userName = user?.name || "Người dùng";
    const userEmail = user?.email || "";
    const avatarSrc = user?.avatar;
    const userInitial = (userName.trim().charAt(0) || "U").toUpperCase();

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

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
                sx={{
                    p: 0,
                    border: "2px solid",
                    borderColor: "transparent",
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <Avatar
                    src={avatarSrc}
                    alt={userName}
                    sx={{
                        width: 30,
                        height: 30,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        backgroundColor: (theme) =>
                            theme.palette.mode === "dark" ? "grey.800" : "grey.200",
                        color: (theme) =>
                            theme.palette.mode === "dark" ? "#ffffff" : "#000000",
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
                            minWidth: 220,
                            mt: 1,
                        }
                    }
                }}
            >
                <Box sx={{px: 2, py: 1.5}}>
                    <Typography variant="subtitle2" sx={{fontWeight: 600, lineHeight: 1.2}}>
                        {userName}
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary", wordBreak: "break-all"}}>
                        {userEmail}
                    </Typography>
                </Box>
                <Divider/>

                <MenuItem component={Link} to={PROFILE_PATH} onClick={handleClose} sx={{py: 1}}>
                    <ListItemIcon>
                        <AccountCircleOutlined fontSize="small"/>
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2">Thông tin cá nhân</Typography>
                    </ListItemText>
                </MenuItem>

                <MenuItem onClick={handleClose} sx={{py: 1}}>
                    <ListItemIcon>
                        <HelpOutlineOutlined fontSize="small"/>
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2">Hướng dẫn sử dụng</Typography>
                    </ListItemText>
                </MenuItem>

                <MenuItem onClick={handleClose} sx={{py: 1}}>
                    <ListItemIcon>
                        <FeedbackOutlined fontSize="small"/>
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2">Góp ý</Typography>
                    </ListItemText>
                </MenuItem>

                <Divider />

                <MenuItem
                    onClick={handleLogoutClick}
                    disabled={loading}
                    sx={(theme) => ({
                        py: 1,
                        color: theme.palette.mode === "dark" ? theme.palette.error.light : theme.palette.error.main,
                        "&:hover": {
                            backgroundColor: alpha(theme.palette.error.main, theme.palette.mode === "dark" ? 0.16 : 0.08)
                        }
                    })}
                >
                    <ListItemIcon sx={{color: "inherit"}}>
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
