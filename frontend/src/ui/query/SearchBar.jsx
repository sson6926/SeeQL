import {useState, useRef, useEffect} from "react";
import {Box, Fade, IconButton, InputBase, Modal, Tooltip, Typography} from "@mui/material";
import {Search, Close} from "@mui/icons-material";

const SEARCH_CONFIG = {
    DEFAULT_PLACEHOLDER: "Tìm kiếm mọi thứ...",
    DEFAULT_SHORTCUT: "Ctrl + K",
    DESKTOP_WIDTH: 260,
    DESKTOP_HEIGHT: 36,
    POPUP_TOP: 76,
    POPUP_HEIGHT: 45,
    POPUP_WIDTH: {xs: "calc(100vw - 24px)", sm: 480, md: 540}
};

const SearchInputField = ({inputRef, placeholder, shortcut, onClose, isPopup = false, ...props}) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                backgroundColor: isPopup ? "background.paper" : "action.hover",
                borderRadius: 1.5,
                height: isPopup ? SEARCH_CONFIG.POPUP_HEIGHT : SEARCH_CONFIG.DESKTOP_HEIGHT,
                boxSizing: "border-box",
                px: isPopup ? 2 : 1.5,
                py: isPopup ? 1 : 2,
                width: isPopup ? "100%" : SEARCH_CONFIG.DESKTOP_WIDTH,
                border: isPopup ? "1px solid" : "none",
                borderColor: "divider",
                boxShadow: isPopup ? "0 8px 24px rgba(0,0,0,0.3)" : "none"
            }}
            {...props}
        >
            <Search sx={{color: "text.secondary", fontSize: "1.1rem", mr: 1, flexShrink: 0}} />
            <InputBase
                inputRef={inputRef}
                placeholder={placeholder}
                sx={{fontSize: 13, flex: 1, minWidth: 60}}
                slotProps={{
                    input: {"aria-label": placeholder.toLowerCase()}
                }}
                onKeyDown={(e) => {
                    if (e.key === "Escape" && onClose) onClose();
                }}
            />
            {shortcut && (
                <Typography
                    variant="caption"
                    sx={{
                        color: "text.secondary",
                        fontSize: 9,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        px: 0.5,
                        ml: 1,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                        display: isPopup ? {xs: "none", sm: "inline-block"} : "inline-block"
                    }}
                >
                    {shortcut}
                </Typography>
            )}
            {isPopup && onClose && (
                <IconButton
                    size="small"
                    onClick={onClose}
                    aria-label="close search"
                    sx={{p: 0.25, ml: 0.5, color: "text.secondary"}}
                >
                    <Close sx={{fontSize: 16}} />
                </IconButton>
            )}
        </Box>
    );
};

export const SearchBar = ({
    placeholder = SEARCH_CONFIG.DEFAULT_PLACEHOLDER,
    shortcut = SEARCH_CONFIG.DEFAULT_SHORTCUT,
    sx = {},
    ...props
}) => {
    const [isOpenMobile, setIsOpenMobile] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setIsOpenMobile((prev) => !prev);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpenMobile) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 50);
        }
    }, [isOpenMobile]);

    const handleToggle = () => {
        setIsOpenMobile((prev) => !prev);
    };

    return (
        <Box sx={{position: "relative", display: "flex", alignItems: "center", ...sx}} {...props}>
            <Box sx={{display: {xs: "block", lg: "none"}}}>
                <Tooltip title={placeholder}>
                    <IconButton
                        size="small"
                        onClick={handleToggle}
                        aria-label={placeholder}
                        sx={{
                            color: isOpenMobile ? "primary.main" : "text.secondary",
                            backgroundColor: isOpenMobile ? "action.selected" : "transparent",
                            "&:hover": {color: "text.primary", backgroundColor: "action.hover"}
                        }}
                    >
                        <Search sx={{fontSize: 20}} />
                    </IconButton>
                </Tooltip>

                <Modal
                    open={isOpenMobile}
                    onClose={() => setIsOpenMobile(false)}
                    closeAfterTransition
                    slotProps={{
                        backdrop: {
                            sx: {
                                backgroundColor: "rgba(0, 0, 0, 0.4)",
                                backdropFilter: "blur(4px)",
                                WebkitBackdropFilter: "blur(4px)"
                            }
                        }
                    }}
                >
                    <Fade in={isOpenMobile}>
                        <Box
                            sx={{
                                position: "fixed",
                                top: SEARCH_CONFIG.POPUP_TOP,
                                left: {xs: 12, sm: "50%"},
                                right: {xs: 12, sm: "auto"},
                                transform: {xs: "none", sm: "translateX(-50%)"},
                                width: SEARCH_CONFIG.POPUP_WIDTH,
                                maxWidth: "100%",
                                zIndex: (theme) => theme.zIndex.modal,
                                outline: "none"
                            }}
                        >
                            <SearchInputField
                                inputRef={inputRef}
                                placeholder={placeholder}
                                shortcut={shortcut}
                                onClose={() => setIsOpenMobile(false)}
                                isPopup={true}
                            />
                        </Box>
                    </Fade>
                </Modal>
            </Box>

            <Box sx={{display: {xs: "none", lg: "flex"}}}>
                <SearchInputField
                    placeholder={placeholder}
                    shortcut={shortcut}
                />
            </Box>
        </Box>
    );
};
