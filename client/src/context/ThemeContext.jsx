import { useEffect, useState } from "react";
import { ThemeContext } from "./themeStore.js";

const THEMES = ["dark", "developer"];

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("portfolio-theme") : null;
    if (saved === "hacker") return "developer";
    return THEMES.includes(saved) ? saved : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const setTheme = (next) => {
    const normalized = next === "dark_mode" ? "dark" : next === "hacker" ? "developer" : next;
    if (!THEMES.includes(normalized)) return;
    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => setThemeState(normalized));
    } else {
      setThemeState(normalized);
    }
  };

  const cycleTheme = () => {
    const idx = THEMES.indexOf(theme);
    setTheme(THEMES[(idx + 1) % THEMES.length]);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
