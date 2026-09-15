import {create} from "zustand";
import {persist} from "zustand/middleware";

const getSystemTheme = () => {
    if (typeof window !== "undefined" && window.matchMedia) {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
};

export const useThemeStore = create(
    persist(
        (set) => ({
            mode: getSystemTheme(),

            toggleTheme: () => {
                set((state) => ({
                    mode: state.mode === "dark" ? "light" : "dark"
                }));
            },

            setMode: (mode) => {
                set({mode});
            }
        }),
        {
            name: "theme",
            partialize: (state) => ({mode: state.mode})
        }
    )
);

export const useIsDarkMode = () => useThemeStore((state) => state.mode === "dark");
export const useThemeMode = () => useThemeStore((state) => state.mode);
export const useToggleTheme = () => useThemeStore((state) => state.toggleTheme);
