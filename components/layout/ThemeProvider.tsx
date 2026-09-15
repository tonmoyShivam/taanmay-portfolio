"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const themeValues: Record<Theme, { bg: string; text: string; secondary: string; border: string }> = {
  light: {
    bg: "#f9f8f6",
    text: "#010101",
    secondary: "rgb(1 1 1 / 0.52)",
    border: "rgb(1 1 1 / 0.1)",
  },
  dark: {
    bg: "#010101",
    text: "#f9f8f6",
    secondary: "rgb(249 248 246 / 0.5)",
    border: "rgb(249 248 246 / 0.1)",
  },
};

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const values = themeValues[theme];
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  root.style.setProperty("--bg", values.bg);
  root.style.setProperty("--text", values.text);
  root.style.setProperty("--secondary", values.secondary);
  root.style.setProperty("--border", values.border);
}

function readTheme(): Theme {
  const stored = localStorage.getItem("theme") as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  if (document.documentElement.classList.contains("dark")) return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(onStoreChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === "theme") onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener("theme-change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("theme-change", onStoreChange);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);

  const setTheme = useCallback((t: Theme) => {
    localStorage.setItem("theme", t);
    applyTheme(t);
    window.dispatchEvent(new Event("theme-change"));
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggle, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
