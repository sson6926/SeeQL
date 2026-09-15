import {useCallback, useEffect, useState} from "react";
import {Box, Zoom} from "@mui/material";
import {KeyboardArrowUp} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

export const ScrollToTopButton = ({
    threshold = 100,
    bottom = 24,
    right = 24,
    zIndex = 1300,
    title = "Cuộn lên đầu trang"
}) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleScroll = useCallback(() => {
        setIsVisible(window.scrollY > threshold);
    }, [threshold]);

    const scrollToTop = useCallback(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    return (
        <Zoom in={isVisible}>
            <Box
                sx={{
                    position: "fixed",
                    bottom,
                    right,
                    zIndex
                }}
            >
                <TooltipButton
                    title={title}
                    placement="left"
                    onClick={scrollToTop}
                    variant="outlined"
                    aria-label={title}
                    sx={{
                        minWidth: 40,
                        width: 40,
                        height: 40,
                        p: 0,
                        borderRadius: "50%",
                        backgroundColor: "background.paper",
                        color: "text.primary",
                        borderColor: "divider",
                        boxShadow: 2,
                        "&:hover": {
                            backgroundColor: "action.hover",
                            borderColor: "text.secondary",
                            boxShadow: 4
                        }
                    }}
                >
                    <KeyboardArrowUp sx={{fontSize: 22}} />
                </TooltipButton>
            </Box>
        </Zoom>
    );
};

