import {useContext} from "react";
import {ThemeContext} from "@stores/ThemeContext.jsx";

export const useThemeMode = () => useContext(ThemeContext);
