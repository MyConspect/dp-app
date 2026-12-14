import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { HandbookShell } from "@/components/handbook/shell/handbook-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { DEFAULT_CONTENT_LOCALE } from "@/lib/i18n/locales";
import { getHandbookNav } from "@/lib/nav/build-nav-for-locale";
import {
  parseTheme,
  THEME_STORAGE_KEY,
  themeRootClassName,
  type Theme,
} from "@/lib/theme";
import "./globals.css";
import "./handbook-content.css";

const SITE_TITLE = "DevPrimer";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: `%s · ${SITE_TITLE}`,
  },
  description: "Developer study & interview handbook",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { rows } = getHandbookNav(DEFAULT_CONTENT_LOCALE);
  const cookieStore = await cookies();
  const theme: Theme = parseTheme(cookieStore.get(THEME_STORAGE_KEY)?.value);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={themeRootClassName(theme)}
      style={{ colorScheme: theme }}
    >
      <body className="h-full overflow-hidden bg-background font-sans text-foreground">
        <ThemeProvider initialTheme={theme}>
          <HandbookShell nodes={rows}>{children}</HandbookShell>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}