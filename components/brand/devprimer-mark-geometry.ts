/** Shared trail geometry — header + favicon must use the same values. */
/** Tight crop so the trail fills the frame (same as in-app header). */
export const DEVPRIMER_MARK_VIEWBOX = "5 6 14.5 13";

export const DEVPRIMER_MARK_TRAIL_PATH =
  "M6.5 17.5 10 12l3.25 3L17.5 7.5";

export const DEVPRIMER_MARK_TRAIL_NODES = [
  { cx: 6.5, cy: 17.5, r: 1.65 },
  { cx: 10, cy: 12, r: 1.65 },
  { cx: 13.25, cy: 15, r: 1.65 },
  { cx: 17.5, cy: 7.5, r: 1.9 },
] as const;

/** Header `md:size-5` — favicon uses the same px so the tab matches the app logo. */
export const DEVPRIMER_MARK_HEADER_PX = 20;

/** Favicon color (tabs ignore `currentColor`). */
export const DEVPRIMER_MARK_TAB_COLOR = "#18181b";

export const DEVPRIMER_MARK_STROKE_WIDTH = 1.5;

/**
 * Tabs show ~16px — same SVG math as the header looks hairline and nodes merge.
 * Slightly heavier stroke + dots so the tab reads like the in-app mark at 20px.
 */
export const DEVPRIMER_MARK_FAVICON_PX = 32;
export const DEVPRIMER_MARK_FAVICON_STROKE_WIDTH = 2.15;
export const DEVPRIMER_MARK_FAVICON_TRAIL_NODES = [
  { cx: 6.5, cy: 17.5, r: 2 },
  { cx: 10, cy: 12, r: 2 },
  { cx: 13.25, cy: 15, r: 2 },
  { cx: 17.5, cy: 7.5, r: 2.25 },
] as const;