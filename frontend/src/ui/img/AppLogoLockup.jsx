import {AppLogo} from "@ui/img/AppLogo.jsx";
import {Link, Typography} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {ROOT_PATH} from "@constants/routePaths.js";
import {useThemeMode} from "@hooks/useThemeMode.js";

export const AppLogoLockup = () => {
    const {isDarkMode}= useThemeMode();

    const logoLockupColor = isDarkMode ? "text.primary" : "primary";

    return (
        <Link
            component={RouterLink}
            to={ROOT_PATH}
            aria-label="Trang chủ SeeQL"
            sx={{ display: "flex", alignItems: "center",  textDecoration: "none" }}
        >
            <AppLogo width={25} sx={{mr: 1}}/>
            <Typography variant={"body1"} sx={{ fontWeight: 700, color: logoLockupColor }}>SeeQL</Typography>
        </Link>
    );
};