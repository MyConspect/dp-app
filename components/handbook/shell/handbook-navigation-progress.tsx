"use client";

import {
  HANDBOOK_PAGE_READY_EVENT,
  type HandbookPageReadyDetail,
} from "@/components/handbook/shell/handbook-page-ready";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const SHOW_DELAY_MS = 120;
/** Hide the indicator if ready never arrives (aborted nav or rare hang). */
const STALL_RESET_MS = 30_000;

function isModifiedClick(event: MouseEvent) {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
}

function isInternalNavigation(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");
  if (
    !href ||
    href.startsWith("#") ||
    anchor.target === "_blank" ||
    anchor.hasAttribute("download")
  ) {
    return false;
  }
  try {
    const url = new URL(anchor.href, window.location.href);
    return url.origin === window.location.origin;
  } catch {
    return false;
  }
}

function currentLocationKey(fallbackPathname = ""): string {
  if (typeof window === "undefined") {
    return fallbackPathname;
  }
  return `${window.location.pathname}${window.location.search}`;
}

function setNavigatingChrome(active: boolean) {
  if (active) {
    document.documentElement.dataset.handbookNavigating = "";
    return;
  }
  delete document.documentElement.dataset.handbookNavigating;
}

export function HandbookNavigationProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigatingRef = useRef(false);
  const lastSettledKeyRef = useRef<string | null>(null);
  const pendingPathRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    if (stallTimerRef.current !== null) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    if (showDelayRef.current !== null) {
      clearTimeout(showDelayRef.current);
      showDelayRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    navigatingRef.current = false;
    pendingPathRef.current = null;
    setVisible(false);
    setNavigatingChrome(false);
  }, [clearTimers]);

  const finish = useCallback(() => {
    if (!navigatingRef.current) {
      return;
    }
    clearTimers();
    navigatingRef.current = false;
    pendingPathRef.current = null;
    lastSettledKeyRef.current = currentLocationKey();
    setNavigatingChrome(false);
    setVisible(false);
  }, [clearTimers]);

  const queueNavigationStart = useCallback(
    (targetPath: string) => {
      clearTimers();
      navigatingRef.current = true;
      pendingPathRef.current = targetPath;

      stallTimerRef.current = setTimeout(() => {
        reset();
      }, STALL_RESET_MS);

      showDelayRef.current = setTimeout(() => {
        showDelayRef.current = null;
        if (!navigatingRef.current) {
          return;
        }
        setNavigatingChrome(true);
        setVisible(true);
      }, SHOW_DELAY_MS);
    },
    [clearTimers, reset],
  );

  useEffect(() => {
    if (lastSettledKeyRef.current === null) {
      lastSettledKeyRef.current = currentLocationKey(pathname);
    }
  }, [pathname]);

  useEffect(() => {
    if (!navigatingRef.current) {
      return;
    }
    pendingPathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const onPageReady = (event: Event) => {
      const detail = (event as CustomEvent<HandbookPageReadyDetail>).detail;
      if (!navigatingRef.current || !detail) {
        return;
      }
      const pending = pendingPathRef.current;
      if (pending !== null && detail.pathname !== pending) {
        return;
      }
      finish();
    };

    window.addEventListener(HANDBOOK_PAGE_READY_EVENT, onPageReady);
    return () => window.removeEventListener(HANDBOOK_PAGE_READY_EVENT, onPageReady);
  }, [finish]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (isModifiedClick(event)) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || !isInternalNavigation(anchor)) {
        return;
      }
      const next = new URL(anchor.href);
      const nextKey = `${next.pathname}${next.search}`;
      if (nextKey === currentLocationKey(pathname)) {
        return;
      }
      queueNavigationStart(next.pathname);
    };

    const onPopState = () => {
      const key = currentLocationKey(pathname);
      const settled = lastSettledKeyRef.current;
      if (settled !== null && key === settled) {
        return;
      }
      queueNavigationStart(window.location.pathname);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
      setNavigatingChrome(false);
    };
  }, [queueNavigationStart, clearTimers, pathname]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-px overflow-hidden bg-[color-mix(in_srgb,var(--color-border)_40%,transparent)] motion-reduce:bg-[var(--handbook-nav-progress)]"
      aria-hidden
    >
      <div className="handbook-navigation-progress__shimmer" />
    </div>
  );
}