"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const toLight = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={toLight ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={!toLight}
      title={toLight ? "Light mode" : "Dark mode"}
      className="nav-item theme-toggle"
    >
      {toLight ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
      <span>{toLight ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
