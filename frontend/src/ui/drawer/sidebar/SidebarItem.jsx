import {Link as RouterLink, useLocation} from "react-router-dom";
import {ListItem, ListItemButton, ListItemIcon, Typography, useTheme} from "@mui/material";

export const SidebarItem = ({item, isTransitioningCollapsed, isMobile, onMobileClose}) => {
    const theme = useTheme();
    const location = useLocation();
    const isActive = location.pathname === item.path;

    return (
        <ListItem disablePadding sx={{mb: 0.5, display: "flex"}}>
            <ListItemButton
                component={RouterLink}
                to={item.path}
                selected={isActive}
                onClick={() => {
                    if (isMobile) onMobileClose?.();
                }}
                sx={{
                    borderRadius: 1.5,
                    height: 44,
                    pl: 1.5,
                    pr: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    color: isActive ? "primary.main" : "text.secondary",
                    backgroundColor: isActive ? "action.selected" : "transparent",
                    width: "100%",
                    position: "relative",
                    transition: theme.transitions.create(
                        ["background-color", "color"],
                        {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        }
                    ),
                    "&:hover": {backgroundColor: "action.hover"},
                    "&.Mui-selected": {
                        color: "primary.main",
                        backgroundColor: "action.selected",
                        "&:hover": {backgroundColor: "action.selected"}
                    }
                }}
            >
                <ListItemIcon
                    sx={{
                        minWidth: 24,
                        mr: 1.5,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: isActive ? "primary.main" : "text.secondary",
                        "& svg": {fontSize: 20}
                    }}
                >
                    {item.icon}
                </ListItemIcon>
                <Typography
                    variant="body2"
                    sx={{
                        position: "absolute",
                        left: "60px",
                        fontSize: 14,
                        fontWeight: isActive ? 600 : 500,
                        opacity: isTransitioningCollapsed ? 0 : 1,
                        maxWidth: isTransitioningCollapsed ? 0 : 180,
                        overflow: "hidden",
                        transition: theme.transitions.create(["opacity", "max-width"], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        }),
                        whiteSpace: "nowrap"
                    }}
                >
                    {item.text}
                </Typography>
            </ListItemButton>
        </ListItem>
    );
};
