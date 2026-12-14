import type { Metadata } from "next";
import { DEFAULT_CONTENT_LOCALE } from "@/lib/i18n/locales";
import { renderHandbookPathname } from "@/lib/handbook/render-handbook-pathname";
import { getHandbookNav } from "@/lib/nav/build-nav-for-locale";

export function generateMetadata(): Metadata {
  const title = getHandbookNav(DEFAULT_CONTENT_LOCALE).pageByHref.get(
    "/conspect",
  )?.title;
  return title ? { title } : {};
}

/** Conspect home at `/` — locale-less URLs, no `/en` prefix. */
export default async function HomePage() {
  return renderHandbookPathname("/conspect");
}
