import {useState} from "react";
import {AppBar, Box, Container} from "@mui/material";
import {useMobileMode} from "@hooks/useMobileMode.js";
import {useSidebarStore} from "@stores/useSidebarStore.js";
import {renderNavItem} from "@ui/navbar/NavbarComponents.jsx";
import {MobileDrawer} from "@ui/drawer/mobile-menu/MobileDrawer.jsx";

export const NavBar = ({config = {}, onToggleSidebar}) => {
    const {isMobileMode} = useMobileMode();
    const hasSidebar = useSidebarStore((state) => state.hasSidebar);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const context = {
        isMobileMode,
        openDrawer: () => setDrawerOpen(true),
        toggleSidebar: onToggleSidebar,
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                backgroundColor: "background.paper",
                color: "text.primary",
                px: hasSidebar || config.fullWidth ? {xs: 2, md: 3} : 1,
                py: 2,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
        >
            <Container
                maxWidth={hasSidebar || config.fullWidth ? false : "xl"}
                disableGutters={hasSidebar || config.fullWidth}
                sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}
            >
                {config.left && (
                    <Box sx={{display: "flex", alignItems: "center", gap: {xs: 1, sm: 2, md: 3}, flexGrow: 1, minWidth: 0, overflow: "hidden", mr: 2}}>
                        {config.left
                            .map((item, index) => {
                                const rendered = renderNavItem(item, context);
                                if (!rendered) return null;
                                return (
                                    <Box key={`${item.type}-${index}`} sx={{minWidth: 0, overflow: "hidden", flexShrink: item.type === "breadcrumbs" ? 1 : 0}}>
                                        {rendered}
                                    </Box>
                                );
                            })
                            .filter(Boolean)}
                    </Box>
                )}

                {config.center && (
                    <Box sx={{display: "flex", justifyContent: "center", gap: 5}}>
                        {config.center?.map((item, i) => (
                            <Box key={`center-${item.type}-${i}`}>
                                {renderNavItem(item, context)}
                            </Box>
                        ))}
                    </Box>
                )}

                {config.right && (
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexShrink: 0, ml: "auto"}}>
                        {config.right.map((item, index) => (
                            <Box key={`${item.type}-${index}`} sx={{display: "flex", alignItems: "center"}}>
                                {renderNavItem(item, context)}
                            </Box>
                        ))}
                    </Box>
                )}

                {config.drawer && (
                    <MobileDrawer
                        open={drawerOpen}
                        onClose={() => setDrawerOpen(false)}
                        items={config.drawer}
                    />
                )}
            </Container>
        </AppBar>
    );
};
