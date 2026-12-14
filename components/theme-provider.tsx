"use client";

import { persistTheme, type Theme } from "@/lib/theme";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

type ThemeContextValue = {
  themes: Theme[];
  theme?: Theme;
  resolvedTheme?: Theme;
  setTheme: Dispatch<SetStateAction<string>>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

function readDomTheme(fallback: Theme): Theme {
  if (typeof document === "undefined") {
    return fallback;
  }
  if (document.documentElement.classList.contains("dark")) {
    return "dark";
  }
  if (document.documentElement.classList.contains("light")) {
    return "light";
  }
  return fallback;
}

export function ThemeProvider({
  children,
  initialTheme,
}: {
  children: ReactNode;
  initialTheme: Theme;
}) {
  const [theme, setThemeState] = useState<Theme>(() =>
    readDomTheme(initialTheme),
  );

  useEffect(() => {
    applyTheme(theme);
    persistTheme(theme);
  }, [theme]);

  const setTheme = useCallback<Dispatch<SetStateAction<string>>>((value) => {
    setThemeState((prev) => {
      const next =
        typeof value === "function"
          ? (value(prev ?? "light") as Theme)
          : (value as Theme);
      const resolved: Theme = next === "dark" ? "dark" : "light";
      persistTheme(resolved);
      applyTheme(resolved);
      return resolved;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      themes: ["light", "dark"],
      theme,
      resolvedTheme: theme,
      setTheme,
    }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      themes: ["light", "dark"],
      setTheme: () => {},
    };
  }
  return ctx;
}
