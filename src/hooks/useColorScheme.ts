import { useCallback, useEffect, useState } from "react";

export type ColorScheme = "dark" | "light";

const STORAGE_KEY = "palette-studio-theme";

function getInitialScheme(): ColorScheme {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function useColorScheme() {
  const [scheme, setScheme] = useState<ColorScheme>(getInitialScheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", scheme);
    window.localStorage.setItem(STORAGE_KEY, scheme);
  }, [scheme]);

  const toggle = useCallback(() => {
    setScheme((s) => (s === "dark" ? "light" : "dark"));
  }, []);

  return { scheme, toggle };
}
