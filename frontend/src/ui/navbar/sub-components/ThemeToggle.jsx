import {DarkMode, LightMode} from "@mui/icons-material";
import {useIsDarkMode, useToggleTheme} from "@stores/useThemeStore.js";
import {useUserPreferencesStore} from "@stores/useUserPreferencesStore.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";

export const IconThemeToggle = () => {
    const isDarkMode = useIsDarkMode();
    const toggleTheme = useToggleTheme();

    const handleToggle = () => {
        const nextMode = isDarkMode ? "light" : "dark";
        toggleTheme();
        useUserPreferencesStore.getState().updatePreferences({themeMode: nextMode}, {debounceMs: 500});
    };

    return (
        <TooltipButton
            title={isDarkMode ? "Chế độ tối" : "Chế độ sáng"}
            onClick={handleToggle}
            variant="outlined"
            size="small"
            sx={{
                padding: 0,
                borderColor: "grey.outline",
                color: "text.primary",
                minWidth: 30,
                width: 30,
                height: 30,
            }}
        >
            {isDarkMode ? (<DarkMode sx={{fontSize: 15}} />) : (<LightMode sx={{fontSize: 15}} />)}
        </TooltipButton>
    );
};
