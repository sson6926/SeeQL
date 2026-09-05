import {Box, useTheme} from "@mui/material";
import {Close, Menu, MenuOpen, PushPinOutlined} from "@mui/icons-material";
import {AppLogoLockup} from "@ui/img/AppLogoLockup.jsx";
import {AppLogo} from "@ui/img/AppLogo.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

export const SidebarHeader = ({
                                  isTransitioningCollapsed,
                                  isHoverExpanded,
                                  isMobile,
                                  onToggleCollapse,
                                  onMobileClose
                              }) => {
    const theme = useTheme();

    return (
        <Box sx={{height: 64, minHeight: 64, display: "flex", alignItems: "center", position: "relative", px: 1.5}}>
            {isTransitioningCollapsed ? (
                <TooltipButton
                    title="Mở menu"
                    placement="right"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onToggleCollapse?.();
                    }}
                    sx={{
                        borderRadius: 1.5,
                        height: 44,
                        pl: 1.5,
                        pr: 1.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        width: "100%",
                        position: "relative",
                        color: "inherit",
                        "&:hover": {
                            backgroundColor: "action.hover",
                            "& .app-logo-icon": {opacity: 0, transform: "scale(0.8)"},
                            "& .hover-menu-icon": {opacity: 1, transform: "scale(1)"}
                        }
                    }}
                >
                    <AppLogo
                        className="app-logo-icon"
                        width={25}
                        sx={{
                            transition: theme.transitions.create(["opacity", "transform"], {
                                duration: theme.transitions.duration.shorter
                            })
                        }}
                    />
                    <Menu
                        className="hover-menu-icon"
                        sx={{
                            position: "absolute",
                            left: "14px",
                            fontSize: 20,
                            opacity: 0,
                            transform: "scale(0.8)",
                            color: "text.primary",
                            transition: theme.transitions.create(["opacity", "transform"], {
                                duration: theme.transitions.duration.shorter
                            })
                        }}
                    />
                </TooltipButton>
            ) : (
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        pl: 1.5,
                        pr: 0.5
                    }}
                >
                    <AppLogoLockup/>

                    {!isMobile && (
                        <TooltipButton
                            title={isHoverExpanded ? "Ghim menu" : "Thu gọn menu"}
                            placement="bottom"
                            onClick={onToggleCollapse}
                            sx={{
                                minWidth: 32,
                                width: 32,
                                height: 32,
                                p: 0,
                                color: "text.secondary",
                                borderRadius: 1.5,
                                "&:hover": {
                                    backgroundColor: "action.hover",
                                    color: "text.primary"
                                }
                            }}
                        >
                            {isHoverExpanded ? (
                                <PushPinOutlined sx={{fontSize: 18, transform: "rotate(45deg)"}}/>
                            ) : (
                                <MenuOpen sx={{fontSize: 20}}/>
                            )}
                        </TooltipButton>
                    )}

                    {isMobile && (
                        <TooltipButton
                            title="Đóng menu"
                            placement="bottom"
                            onClick={onMobileClose}
                            sx={{
                                minWidth: 32,
                                width: 32,
                                height: 32,
                                p: 0,
                                color: "text.secondary",
                                borderRadius: 1.5,
                                "&:hover": {
                                    backgroundColor: "action.hover",
                                    color: "text.primary"
                                }
                            }}
                        >
                            <Close sx={{fontSize: 20}}/>
                        </TooltipButton>
                    )}
                </Box>
            )}
        </Box>
    );
};
