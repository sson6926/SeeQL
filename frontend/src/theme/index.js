import {createTheme} from "@mui/material/styles";
import {typography} from "./typography.js";
import {components} from "./components.js";
import {darkPalette, lightPalette} from "./palette.js";

const baseThemeOptions = {
    typography,
    components,
};

export const lightTheme = createTheme({
    ...baseThemeOptions,
    palette: lightPalette,
});

export const darkTheme = createTheme({
    ...baseThemeOptions,
    palette: darkPalette,
});

export * from "./palette.js";
export * from "./typography.js";
export * from "./components.js";
