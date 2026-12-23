"use client";

import { Contrast } from "lucide-react";
import { setTheme } from "./CommandPalette";

export default function ThemeToggle({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  function flip() {
    const saved = document.documentElement.dataset.theme;
    const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  }
  return (
    <button type="button" onClick={flip} aria-label="Switch between light and dark" title="Switch between light and dark" className={`group flex min-h-11 min-w-11 items-center justify-center gap-3 ${className}`}>
      <Contrast size={18} aria-hidden="true" className="transition-transform duration-base ease-out group-hover:rotate-180" />
      {children}
    </button>
  );
}
