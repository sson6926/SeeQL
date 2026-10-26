import {useRef, useState} from "react";
import {Box, Drawer, useTheme} from "@mui/material";
import {SidebarHeader} from "@ui/drawer/sidebar/SidebarHeader.jsx";
import {SidebarSection} from "@ui/drawer/sidebar/SidebarSection.jsx";

export const SideBar = ({
                            sections = [],
                            isCollapsed = false,
                            onToggleCollapse,
                            isMobile = false,
                            mobileOpen = false,
                            onMobileClose
                        }) => {
    const theme = useTheme();
    const [isHovered, setIsHovered] = useState(false);
    const effectiveHovered = isMobile ? false : isHovered;
    const sidebarWidth = isCollapsed ? (effectiveHovered ? 260 : 72) : 260;

    const isTransitioningCollapsed = isMobile ? false : (isCollapsed && !effectiveHovered);
    const isHoverExpanded = isCollapsed && effectiveHovered;

    const touchStartX = useRef(null);
    const touchStartY = useRef(null);

    const handleTouchStart = (e) => {
        if (isMobile) return;
        const touch = e.touches[0];
        touchStartX.current = touch.clientX;
        touchStartY.current = touch.clientY;
    };

    const handleTouchEnd = (e) => {
        if (isMobile || touchStartX.current === null || touchStartY.current === null) return;
        const touch = e.changedTouches[0];
        const diffX = touch.clientX - touchStartX.current;
        const diffY = touch.clientY - touchStartY.current;

        touchStartX.current = null;
        touchStartY.current = null;

        if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 0 && isCollapsed) {
                onToggleCollapse?.();
            } else if (diffX < 0 && !isCollapsed) {
                onToggleCollapse?.();
            }
        }
    };

    const sidebarContent = (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                backgroundColor: "background.paper",
                overflowX: "hidden"
            }}
        >
            <SidebarHeader
                isTransitioningCollapsed={isTransitioningCollapsed}
                isHoverExpanded={isHoverExpanded}
                isMobile={isMobile}
                onToggleCollapse={onToggleCollapse}
                onMobileClose={onMobileClose}
            />

            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    overflowX: "hidden",
                    px: 1.5,
                    py: 1,
                    scrollbarWidth: isTransitioningCollapsed ? "none" : "thin",
                    "&::-webkit-scrollbar": {
                        display: isTransitioningCollapsed ? "none" : "block",
                        width: "6px"
                    },
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "action.hover",
                        borderRadius: "3px"
                    }
                }}
            >
                {sections.map((section, idx) => (
                    <SidebarSection
                        key={idx}
                        section={section}
                        isTransitioningCollapsed={isTransitioningCollapsed}
                        isMobile={isMobile}
                        onMobileClose={onMobileClose}
                    />
                ))}
            </Box>
        </Box>
    );

    if (isMobile) {
        return (
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onMobileClose}
                sx={{"& .MuiDrawer-paper": {width: 280, boxSizing: "border-box", backgroundColor: "background.paper"}}}
            >
                {sidebarContent}
            </Drawer>
        );
    }

    return (
        <Box
            component="nav"
            onMouseEnter={() => {
                if (isCollapsed) setIsHovered(true);
            }}
            onMouseLeave={() => {
                if (isCollapsed) setIsHovered(false);
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            sx={{
                width: sidebarWidth,
                flexShrink: 0,
                alignSelf: "stretch",
                borderRight: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                boxSizing: "border-box",
                transition: theme.transitions.create("width", {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.enteringScreen
                })
            }}
        >
            <Drawer
                variant="permanent"
                open
                sx={{
                    "& .MuiDrawer-paper": {
                        width: sidebarWidth,
                        boxSizing: "border-box",
                        borderRight: "1px solid",
                        borderColor: "divider",
                        overflowX: "hidden",
                        height: "100vh",
                        top: 0,
                        transition: theme.transitions.create("width", {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        })
                    }
                }}
            >
                {sidebarContent}
            </Drawer>
        </Box>
    );
};
