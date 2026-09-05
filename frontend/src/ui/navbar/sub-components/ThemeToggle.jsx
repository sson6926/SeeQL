import {LightMode, DarkMode} from "@mui/icons-material";
import {useThemeMode} from "@hooks/useThemeMode.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

const NAVBAR_ICON_BUTTON_SX = {
    minWidth: 30,
    width: 30,
    height: 30,
    padding: 0,
    borderColor: "grey.outline",
    color: "text.primary",
};

export const IconThemeToggle = () => {
    const {isDarkMode, toggleTheme} = useThemeMode();

    return (
        <TooltipButton
            title={isDarkMode ? "Chế độ tối" : "Chế độ sáng"}
            onClick={toggleTheme}
            variant="outlined"
            sx={NAVBAR_ICON_BUTTON_SX}
        >
            {isDarkMode ? (<DarkMode sx={{fontSize: 15}}/>) : (<LightMode sx={{fontSize: 15}}/>)}
        </TooltipButton>
    );
};

