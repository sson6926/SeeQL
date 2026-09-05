import {useMediaQuery, useTheme} from "@mui/material";

export const useMobileMode = (breakpoint = "sm") => {
    const theme = useTheme();
    const isMobileMode = useMediaQuery(theme.breakpoints.down(breakpoint));

    return {isMobileMode};
};
