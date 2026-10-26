import {useState, useEffect} from "react";
import {Outlet} from "react-router-dom";
import {Box} from "@mui/material";
import {SideBar} from "@ui/drawer/sidebar/SideBar.jsx";
import {NavBar} from "@ui/navbar/NavBar.jsx";
import {useMobileMode} from "@hooks/useMobileMode.js";
import {useSidebarStore} from "@stores/useSidebarStore.js";

export const SidebarLayout = ({
    sidebarSections = [],
    isCollapsed: propIsCollapsed,
    onCollapseToggle,
    navbarConfig = {},
    children
}) => {
    const {isMobileMode} = useMobileMode();
    const setSidebarState = useSidebarStore((state) => state.setSidebarState);

    const [localCollapsed, setLocalCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const isCollapsed = propIsCollapsed !== undefined ? propIsCollapsed : localCollapsed;
    const sidebarWidth = isMobileMode ? 0 : (isCollapsed ? 72 : 260);

    useEffect(() => {
        setSidebarState({
            isCollapsed,
            sidebarWidth,
            hasSidebar: true
        });

        return () => {
            setSidebarState({
                isCollapsed: false,
                sidebarWidth: 0,
                hasSidebar: false
            });
        };
    }, [isCollapsed, sidebarWidth, setSidebarState]);

    const handleCollapseToggle = () => {
        if (isMobileMode) {
            setMobileOpen(!mobileOpen);
        } else {
            const nextState = !isCollapsed;
            setLocalCollapsed(nextState);
            if (onCollapseToggle) {
                onCollapseToggle(nextState);
            }
        }
    };

    return (
        <Box sx={{display: "flex", minHeight: "100vh", backgroundColor: "background.default"}}>
            <SideBar
                sections={sidebarSections}
                isCollapsed={isCollapsed}
                onToggleCollapse={handleCollapseToggle}
                isMobile={isMobileMode}
                mobileOpen={mobileOpen}
                onMobileClose={() => setMobileOpen(false)}
            />

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                    minWidth: 0,
                    minHeight: "100vh"
                }}
            >
                <NavBar config={navbarConfig} onToggleSidebar={handleCollapseToggle} />

                <Box component="main" sx={{flexGrow: 1, overflowY: "auto", p: {xs: 2, md: 3}}}>
                    {children ?? <Outlet />}
                </Box>
            </Box>
        </Box>
    );
};
