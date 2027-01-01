import {Link, useLocation} from "react-router-dom";
import {ListItem, ListItemButton, ListItemIcon, Typography, useTheme} from "@mui/material";
import {alpha} from "@mui/material/styles";

export const SidebarItem = ({item, isTransitioningCollapsed, isMobile, onMobileClose}) => {
    const theme = useTheme();
    const location = useLocation();

    const currentPath = location.pathname;
    const itemPath = item.path;

    const isActive =
        currentPath === itemPath ||
        (!item.exact &&
            itemPath !== "/" &&
            itemPath !== "/admin" &&
            currentPath.startsWith(`${itemPath}/`));

    const activeColor =
        theme.palette.mode === "dark"
            ? theme.palette.primary.light
            : theme.palette.primary.main;

    const activeBgColor =
        theme.palette.mode === "dark"
            ? alpha(theme.palette.primary.main, 0.16)
            : alpha(theme.palette.primary.main, 0.1);

    return (
        <ListItem disablePadding sx={{mb: 0.5, display: "flex"}}>
            <ListItemButton
                component={Link}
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
                    color: isActive ? activeColor : "text.secondary",
                    backgroundColor: isActive ? activeBgColor : "transparent",
                    width: "100%",
                    position: "relative",
                    transition: theme.transitions.create(
                        ["background-color", "color"],
                        {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        }
                    ),
                    "&:hover": {
                        backgroundColor: isActive
                            ? (theme.palette.mode === "dark"
                                ? alpha(theme.palette.primary.main, 0.22)
                                : alpha(theme.palette.primary.main, 0.14))
                            : "action.hover"
                    },
                    "&.Mui-selected": {
                        color: activeColor,
                        backgroundColor: activeBgColor,
                        "&:hover": {
                            backgroundColor: theme.palette.mode === "dark"
                                ? alpha(theme.palette.primary.main, 0.22)
                                : alpha(theme.palette.primary.main, 0.14)
                        }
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
                        color: isActive ? activeColor : "text.secondary",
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
