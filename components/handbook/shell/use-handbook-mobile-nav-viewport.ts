"use client";

import { useSyncExternalStore } from "react";

/** Matches Tailwind `md:` — mobile nav is below this width. */
const MOBILE_NAV_MEDIA = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_NAV_MEDIA);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(MOBILE_NAV_MEDIA).matches;
}

function getServerSnapshot() {
  return false;
}

export function useHandbookMobileNavViewport(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}