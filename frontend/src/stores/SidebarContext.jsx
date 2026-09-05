import {createContext, useContext} from "react";

export const SidebarContext = createContext({
    isCollapsed: false,
    sidebarWidth: 0,
    hasSidebar: false
});

export const useSidebar = () => useContext(SidebarContext);
