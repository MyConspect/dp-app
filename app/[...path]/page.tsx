import type { Metadata } from "next";
import { DEFAULT_CONTENT_LOCALE } from "@/lib/i18n/locales";
import { renderHandbookPathname } from "@/lib/handbook/render-handbook-pathname";
import { getHandbookNav } from "@/lib/nav/build-nav-for-locale";

type HandbookPathPageProps = {
  params: Promise<{ path: string[] }>;
};

export async function generateMetadata({
  params,
}: HandbookPathPageProps): Promise<Metadata> {
  const { path } = await params;
  const pathname = `/${path.join("/")}`;
  const title = getHandbookNav(DEFAULT_CONTENT_LOCALE).pageByHref.get(
    pathname,
  )?.title;
  return title ? { title } : {};
}

export default async function HandbookPathPage({
  params,
}: HandbookPathPageProps) {
  const { path } = await params;
  return renderHandbookPathname(`/${path.join("/")}`);
}
