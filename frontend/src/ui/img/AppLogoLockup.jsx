import {AppLogo} from "@ui/img/AppLogo.jsx";
import {Box, Typography, Link} from "@mui/material";
import {ROOT_PATH} from "@constants/routePaths.js";
import {useThemeMode} from "@hooks/useThemeMode.js";

export const AppLogoLockup = () => {
    const {isDarkMode}= useThemeMode();

    const logoLockupColor = isDarkMode ? "text.primary" : "primary";

    return (
        <Box
            component={Link}
            href={ROOT_PATH}
            sx={{ display: "flex", alignItems: "center",  textDecoration: "none" }}
        >
            <AppLogo width={25} sx={{mr: 1}}/>
            <Typography variant={"body1"} sx={{ fontWeight: 700, color: logoLockupColor }}>SeeQL</Typography>
        </Box>
    );
};