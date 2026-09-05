import {createContext, useEffect, useMemo, useState} from "react";
import {CssBaseline, ThemeProvider, useMediaQuery} from "@mui/material";
import {darkTheme, lightTheme} from "@themes/index.js";

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
    const systemPrefersDark = useMediaQuery("(prefers-color-scheme: dark)");

    const [mode, setMode] = useState(() => {
        const saved = localStorage.getItem("theme");
        if (saved) return saved;
        return systemPrefersDark ? "dark" : "light";
    });

    useEffect(() => {
        localStorage.setItem("theme", mode);
    }, [mode]);

    const theme = useMemo(
        () => (mode === "dark" ? darkTheme : lightTheme),
        [mode]
    );

    const isDarkMode = mode === "dark";

    const toggleTheme = () => {
        setMode((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <ThemeContext.Provider value={{ mode, isDarkMode, toggleTheme }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    );
};
