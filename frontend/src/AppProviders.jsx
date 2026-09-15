import {useMemo} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {CssBaseline, ThemeProvider} from "@mui/material";
import {SnackbarProvider} from "notistack";
import {useThemeMode} from "@stores/useThemeStore.js";
import {darkTheme, lightTheme} from "@themes/index.js";
import {GlobalLoadingBackdrop} from "@ui/backdrop/GlobalLoadingBackdrop.jsx";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 1000 * 60 * 5
        }
    }
});

export const AppProviders = ({children}) => {
    const mode = useThemeMode();
    const theme = useMemo(() => (mode === "dark" ? darkTheme : lightTheme), [mode]);

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <SnackbarProvider
                    maxSnack={5}
                    autoHideDuration={3000}
                    anchorOrigin={{vertical: "top", horizontal: "right"}}
                >
                    {children}
                    <GlobalLoadingBackdrop />
                </SnackbarProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
};
