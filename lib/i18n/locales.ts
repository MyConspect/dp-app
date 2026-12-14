/** Study locales — parse/nav/search built once per locale; row `label` is already localized. */
export const CONTENT_LOCALES = ["en", "ru"] as const;

export type ContentLocale = (typeof CONTENT_LOCALES)[number];

export const DEFAULT_CONTENT_LOCALE: ContentLocale = "en";

/** Ported parse/catalog helpers (main branch names). */
export type Locale = ContentLocale;

export const DEFAULT_LOCALE: Locale = DEFAULT_CONTENT_LOCALE;
