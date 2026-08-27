import {ThemeContextProvider} from "@stores/ThemeContext.jsx";

export const AppProviders = ({ children }) => {
    return (
        <ThemeContextProvider>
            {children}
        </ThemeContextProvider>
    );
};