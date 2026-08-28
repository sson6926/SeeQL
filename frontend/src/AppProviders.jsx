import {ThemeContextProvider} from "@stores/ThemeContext.jsx";
import {LoadingBackdropProvider} from "@stores/LoadingBackdropContext.jsx";
import {SnackbarProvider} from "notistack";

export const AppProviders = ({ children }) => {
    return (
        <ThemeContextProvider>
            <LoadingBackdropProvider>
                <SnackbarProvider
                    maxSnack={5}
                    autoHideDuration={3000}
                    anchorOrigin={{vertical: "top", horizontal: "right"}}
                >
                    {children}
                </SnackbarProvider>
            </LoadingBackdropProvider>
        </ThemeContextProvider>
    );
};