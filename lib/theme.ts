export const THEME_STORAGE_KEY = "theme";

export type Theme = "light" | "dark";

export function parseTheme(value: string | undefined | null): Theme {
  return value === "dark" ? "dark" : "light";
}

export function themeRootClassName(theme: Theme): string {
  return `h-full antialiased ${theme}`;
}

/** Persist for SSR (`cookies()`) and client toggle. */
export function persistTheme(theme: Theme): void {
  if (typeof document === "undefined") {
    return;
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* private mode */
  }
  document.cookie = `${THEME_STORAGE_KEY}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
}