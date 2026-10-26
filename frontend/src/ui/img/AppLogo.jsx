import logo_white from "@assets/logo/SEEQL-LOGO-WHITE.svg";
import logo_colorful from "@assets/logo/SEEQL-LOGO-COLORFUL.svg";
import {useIsDarkMode} from "@stores/useThemeStore.js";
import {Box} from "@mui/material";

export const AppLogo = ({sx, ...props}) => {
    const isDarkMode = useIsDarkMode();

    const logo = isDarkMode ? logo_white : logo_colorful;

    return <Box component="img" src={logo} alt="SeeQL Logo" sx={{...sx}} {...props} />;
};