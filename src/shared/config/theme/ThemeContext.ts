import { createContext } from "react";

export const Theme = {
    RED: "red-theme",
    YELLOW: "yellow-theme",
} as const;

export type Themetype = (typeof Theme)[keyof typeof Theme];

interface ThemeContextProps {
    theme?: Themetype;
    setTheme?: (theme: Themetype) => void;  
}

export const LOCAL_STORAGE_THEME_KEY = "theme";

export const ThemeContext = createContext<ThemeContextProps>({});


