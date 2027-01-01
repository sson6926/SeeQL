import {create} from "zustand";
import {persist} from "zustand/middleware";

const getSystemTheme = () => {
    if (typeof window !== "undefined" && window.matchMedia) {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
};

const resolveMode = (preference) => {
    if (preference === "dark" || preference === "light") {
        return preference;
    }
    return getSystemTheme();
};

export const useThemeStore = create(
    persist(
        (set) => ({
            preference: "system",
            mode: getSystemTheme(),

            toggleTheme: () => {
                set((state) => {
                    const next = state.mode === "dark" ? "light" : "dark";
                    return {preference: next, mode: next};
                });
            },

            setMode: (mode) => {
                const resolved = resolveMode(mode);
                const preference = mode === "dark" || mode === "light" || mode === "system" ? mode : resolved;
                set({preference, mode: resolved});
            }
        }),
        {
            name: "theme",
            partialize: (state) => ({preference: state.preference, mode: state.mode})
        }
    )
);

export const useIsDarkMode = () => useThemeStore((state) => state.mode === "dark");
export const useThemeMode = () => useThemeStore((state) => state.mode);
export const useThemePreference = () => useThemeStore((state) => state.preference || state.mode);
export const useToggleTheme = () => useThemeStore((state) => state.toggleTheme);
