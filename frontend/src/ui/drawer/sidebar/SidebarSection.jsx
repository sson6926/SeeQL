import {Box, Divider, List, Typography, useTheme} from "@mui/material";
import {SidebarItem} from "@ui/drawer/sidebar/SidebarItem.jsx";

export const SidebarSection = ({section, isTransitioningCollapsed, isMobile, onMobileClose}) => {
    const theme = useTheme();

    return (
        <Box sx={{mb: 1}}>
            <Box sx={{position: "relative", minHeight: 16, display: "flex", alignItems: "center", mb: 0.5}}>
                <Typography
                    variant="caption"
                    sx={{
                        pl: 1.5,
                        display: "block",
                        fontWeight: 700,
                        color: "text.secondary",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        fontSize: 11,
                        opacity: isTransitioningCollapsed ? 0 : 1,
                        transition: theme.transitions.create("opacity", {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        }),
                        whiteSpace: "nowrap"
                    }}
                >
                    {section.title}
                </Typography>

                <Divider
                    sx={{
                        position: "absolute",
                        left: 8,
                        right: 8,
                        width: "calc(100% - 16px)",
                        opacity: isTransitioningCollapsed ? 1 : 0,
                        transition: theme.transitions.create("opacity", {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        })
                    }}
                />
            </Box>
            <List disablePadding>
                {section.items.map((item, itemIdx) => (
                    <SidebarItem
                        key={itemIdx}
                        item={item}
                        isTransitioningCollapsed={isTransitioningCollapsed}
                        isMobile={isMobile}
                        onMobileClose={onMobileClose}
                    />
                ))}
            </List>
        </Box>
    );
};
