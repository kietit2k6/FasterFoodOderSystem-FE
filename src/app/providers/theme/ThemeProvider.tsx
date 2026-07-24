import { LOCAL_STORAGE_THEME_KEY, Theme, ThemeContext, type Themetype } from "@/shared/config"
import { useEffect, useState, type ReactNode } from "react"

interface ThemeProviderProps {
    children: ReactNode;
}

const defaultTheme = (localStorage.getItem(LOCAL_STORAGE_THEME_KEY) as Themetype) || Theme.YELLOW;

export default function ThemeProvider({children} : ThemeProviderProps) {
    const [theme, setTheme] = useState<Themetype>(defaultTheme);

    useEffect(()=>{
        document.body.className = `${theme}`;
    }, [theme]);
  return (
    <>
      <ThemeContext.Provider value={{theme, setTheme}}>{children}</ThemeContext.Provider>
    </>
  );
};
