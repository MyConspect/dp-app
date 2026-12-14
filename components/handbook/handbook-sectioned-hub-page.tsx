"use client";

import { dispatchHandbookPageReady } from "@/components/handbook/shell/handbook-page-ready";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HandbookSectionedHubSkeleton } from "@/components/handbook/handbook-sectioned-hub-skeleton";
import {
  packSectionedHubArticle,
  unpackSectionedHubArticle,
} from "@/lib/handbook/sectioned-hub-pack";

const WIDE_CONTAINER_MIN_PX = 680;
const UNIT_GAP_PX = 0;
const PART_GAP_PX = 20;
const PART_MIN_HEIGHT_PX = 900;
/** Pack inset so last lines are not clipped by overflow:hidden on parts. */
const PART_PACK_INSET_PX = 24;
const PART_PADDING_PX = 0;

function readPxVar(el: HTMLElement, name: string, fallback: number): number {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  if (!raw) {
    return fallback;
  }
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : fallback;
}

/** One viewport part = main scroll client box (e.g. 1060×960). */
function layoutSectionedHub(
  page: HTMLElement,
  scroll: HTMLElement,
): { wide: boolean; maxCols: number } {
  const article = page.querySelector(".handbook-hub-sectioned--cluster-wrap");
  if (!(article instanceof HTMLElement)) {
    return { wide: false, maxCols: 1 };
  }

  const colW = readPxVar(page, "--handbook-hub-column-width", 320);
  const gap = readPxVar(page, "--handbook-hub-column-gap", UNIT_GAP_PX);
  const partW = scroll.clientWidth;
  const viewportH = scroll.clientHeight;
  const partMinH = readPxVar(page, "--handbook-hub-part-min-height", PART_MIN_HEIGHT_PX);
  const partH = Math.max(viewportH, partMinH);

  if (partW < WIDE_CONTAINER_MIN_PX) {
    unpackSectionedHubArticle(article);
    return { wide: false, maxCols: 1 };
  }

  const maxCols = Math.max(1, Math.floor((partW + gap) / (colW + gap)));
  const columnsWidth = maxCols * colW + Math.max(0, maxCols - 1) * gap;

  page.style.setProperty("--handbook-hub-cols-max", String(maxCols));
  page.style.setProperty("--handbook-hub-part-width", `${partW}px`);
  page.style.setProperty("--handbook-hub-viewport-height", `${viewportH}px`);
  page.style.setProperty("--handbook-hub-part-height", `${partH}px`);
  page.style.setProperty("--handbook-hub-columns-width", `${columnsWidth}px`);
  page.style.setProperty(
    "--handbook-sectioned-column-max-height",
    `${partH}px`,
  );

  const columnMaxHeight = Math.max(
    120,
    partH - PART_PACK_INSET_PX - PART_PADDING_PX,
  );

  packSectionedHubArticle(article, {
    partWidth: partW,
    visualPartHeight: partH,
    columnMaxHeight,
    maxCols,
    columnWidth: colW,
    unitGapPx: gap,
    partGapPx: PART_GAP_PX,
  });

  return { wide: true, maxCols };
}

export function HandbookSectionedHubPage({ html }: { html: string }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const [isPacking, setIsPacking] = useState(true);
  const [skeletonCols, setSkeletonCols] = useState(3);
  const showInitialSkeleton = useRef(true);

  useEffect(() => {
    if (isPacking) {
      return;
    }
    dispatchHandbookPageReady(pathname);
  }, [isPacking, pathname]);

  useEffect(() => {
    const page = ref.current;
    if (!page) {
      return;
    }

    const scroll = page.closest(".handbook-main-scroll");
    if (!(scroll instanceof HTMLElement)) {
      return;
    }

    let frame = 0;
    let packFrame = 0;

    const run = (showSkeleton: boolean) => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(packFrame);

      if (showSkeleton) {
        setIsPacking(true);
      }

      frame = requestAnimationFrame(() => {
        packFrame = requestAnimationFrame(() => {
          const { wide, maxCols } = layoutSectionedHub(page, scroll);
          setSkeletonCols(wide ? maxCols : 1);
          setIsPacking(false);
          showInitialSkeleton.current = false;
        });
      });
    };

    showInitialSkeleton.current = true;
    run(true);

    const ro = new ResizeObserver(() => {
      run(showInitialSkeleton.current);
    });
    ro.observe(scroll);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(packFrame);
      ro.disconnect();
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="handbook-page handbook-page--sectioned-hub relative"
    >
      {isPacking ? (
        <div
          className="absolute inset-0 z-10 bg-background"
          aria-busy="true"
          aria-label="Arranging topics"
        >
          <HandbookSectionedHubSkeleton columnCount={skeletonCols} />
        </div>
      ) : null}
      <div
        className={
          isPacking
            ? "opacity-0"
            : "opacity-100 transition-opacity duration-150"
        }
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}