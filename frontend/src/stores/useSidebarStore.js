import {create} from "zustand";

export const useSidebarStore = create((set) => ({
    isCollapsed: false,
    hasSidebar: false,
    sidebarWidth: 0,

    setSidebarState: (patch) => {
        set((state) => ({...state, ...patch}));
    },

    toggleCollapsed: () => {
        set((state) => ({isCollapsed: !state.isCollapsed}));
    }
}));
