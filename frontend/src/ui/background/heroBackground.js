import {alpha} from "@mui/material/styles";

export const getHeroBackgroundStyles = (theme, opacity = 0.15) => {
    const gridColor = theme.palette.mode === "dark" ? "#393939" : "#ececec";

    return {
        backgroundColor: "background.default",
        backgroundImage: `
            radial-gradient( circle at 90% 10%, ${alpha(theme.palette.primary.main, opacity)}, transparent 30%),
            radial-gradient( circle at 10% 90%, ${alpha(theme.palette.primary.main, opacity)}, transparent 30% ),
            linear-gradient( to right, ${alpha(gridColor, 0.5)} 1px, transparent 1px),
            linear-gradient( to bottom, ${alpha(gridColor, 0.5)} 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 40px 40px, 40px 40px",
    };
};
