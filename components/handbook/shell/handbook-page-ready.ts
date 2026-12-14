"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

export const HANDBOOK_PAGE_READY_EVENT = "handbook:page-ready";

export type HandbookPageReadyDetail = { pathname: string };

export function dispatchHandbookPageReady(pathname: string) {
  window.dispatchEvent(
    new CustomEvent<HandbookPageReadyDetail>(HANDBOOK_PAGE_READY_EVENT, {
      detail: { pathname },
    }),
  );
}

/** Fires when a server-rendered handbook page chunk has committed (concept / simple hub). */
export function HandbookPageReady() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    dispatchHandbookPageReady(pathname);
  }, [pathname]);

  return null;
}