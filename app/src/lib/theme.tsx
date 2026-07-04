"use client";

import * as React from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "arclite-theme";

/**
 * Inline script (stringified) injected before hydration to set the correct
 * theme class on <html> and avoid a flash of the wrong theme.
 * Falls back to system preference (prefers-color-scheme) when nothing is stored,
 * then to light mode as the final default.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");var d=document.documentElement;var isDark;if(t==="dark"){isDark=true;}else if(t==="light"){isDark=false;}else{isDark=window.matchMedia('(prefers-color-scheme:dark)').matches;}d.classList.toggle("light",!isDark);d.classList.toggle("dark",isDark);}catch(e){document.documentElement.classList.add("light");}})();`;

/* ── External store: the source of truth is the <html> class set by the
   init script. We read it via useSyncExternalStore so there is no
   set-state-in-effect and no flash. ── */

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", theme === "light");
  root.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
  emit();
}

export function useTheme() {
  const theme = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = React.useCallback((t: Theme) => applyTheme(t), []);
  const toggleTheme = React.useCallback(
    () => applyTheme(theme === "dark" ? "light" : "dark"),
    [theme]
  );

  return { theme, setTheme, toggleTheme };
}

/** Pass-through provider kept for API stability; the store needs no context. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
