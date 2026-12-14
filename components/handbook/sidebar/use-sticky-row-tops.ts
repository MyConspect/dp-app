"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  SIDEBAR_STICKY_ROW_PX,
  stickyTopsFromHeights,
} from "@/components/handbook/sidebar/sidebar-row-model";

const EMPTY_STICKY_INDEX = new Map<string, number>();

function topsEqual(a: Map<string, number>, b: Map<string, number>): boolean {
  if (a.size !== b.size) return false;
  for (const [id, top] of a) {
    const other = b.get(id);
    if (other === undefined || Math.abs(other - top) >= 0.5) return false;
  }
  return true;
}

function orderedStickyIds(stickyPathIndex: Map<string, number>): string[] {
  return [...stickyPathIndex.entries()]
    .sort((a, b) => a[1] - b[1])
    .map(([id]) => id);
}

export function useStickyRowTops(stickyPathIndex: Map<string, number>): {
  stickyTops: Map<string, number>;
  setStickyNode: (id: string, node: HTMLElement | null) => void;
} {
  const nodesRef = useRef(new Map<string, HTMLElement>());
  const [stickyTops, setStickyTops] = useState<Map<string, number>>(
    () => new Map(),
  );

  const measure = useCallback(() => {
    const ids = orderedStickyIds(stickyPathIndex);
    const heights = new Map<string, number>();
    for (const id of ids) {
      const node = nodesRef.current.get(id);
      if (!node) continue;
      const height = node.getBoundingClientRect().height;
      if (height > 0) heights.set(id, height);
    }
    const next = stickyTopsFromHeights(ids, heights, SIDEBAR_STICKY_ROW_PX);
    setStickyTops((prev) => (topsEqual(prev, next) ? prev : next));
  }, [stickyPathIndex]);

  const observerRef = useRef<ResizeObserver | null>(null);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      measure();
    });
    observerRef.current = observer;
    for (const id of orderedStickyIds(stickyPathIndex)) {
      const node = nodesRef.current.get(id);
      if (node) observer.observe(node);
    }
    const frame = requestAnimationFrame(() => {
      measure();
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      observerRef.current = null;
    };
  }, [stickyPathIndex, measure]);

  const setStickyNode = useCallback((id: string, node: HTMLElement | null) => {
    const nodes = nodesRef.current;
    const prev = nodes.get(id) ?? null;
    if (prev === node) return;
    const observer = observerRef.current;
    if (prev) observer?.unobserve(prev);
    if (node) {
      nodes.set(id, node);
      observer?.observe(node);
    } else {
      nodes.delete(id);
    }
    if (observer) measure();
  }, [measure]);

  return { stickyTops, setStickyNode };
}

export function stickyIndexForMeasure(
  searching: boolean,
  stickyPathIndex: Map<string, number>,
): Map<string, number> {
  return searching ? EMPTY_STICKY_INDEX : stickyPathIndex;
}
