import {
  DEVPRIMER_MARK_FAVICON_PX,
  DEVPRIMER_MARK_FAVICON_STROKE_WIDTH,
  DEVPRIMER_MARK_FAVICON_TRAIL_NODES,
  DEVPRIMER_MARK_STROKE_WIDTH,
  DEVPRIMER_MARK_TAB_COLOR,
  DEVPRIMER_MARK_TRAIL_NODES,
  DEVPRIMER_MARK_TRAIL_PATH,
  DEVPRIMER_MARK_VIEWBOX,
} from "@/components/brand/devprimer-mark-geometry";

export {
  DEVPRIMER_MARK_FAVICON_PX,
  DEVPRIMER_MARK_HEADER_PX,
  DEVPRIMER_MARK_TAB_COLOR,
  DEVPRIMER_MARK_VIEWBOX,
} from "@/components/brand/devprimer-mark-geometry";

type DevPrimerMarkProps = {
  className?: string;
  size?: number;
  color?: string;
  /** Heavier stroke + nodes for browser tab favicons. */
  variant?: "header" | "favicon";
  /** For `next/og` ImageResponse — drops attrs Satori rejects. */
  raster?: boolean;
};

export function DevPrimerMark({
  className,
  size,
  color,
  variant = "header",
  raster = false,
}: DevPrimerMarkProps) {
  const useFixedColor = color !== undefined;
  const stroke = useFixedColor ? color : "currentColor";
  const fill = useFixedColor ? color : "currentColor";
  const forFavicon = variant === "favicon";
  const nodes = forFavicon
    ? DEVPRIMER_MARK_FAVICON_TRAIL_NODES
    : DEVPRIMER_MARK_TRAIL_NODES;
  const strokeWidth = forFavicon
    ? DEVPRIMER_MARK_FAVICON_STROKE_WIDTH
    : DEVPRIMER_MARK_STROKE_WIDTH;

  return (
    <svg
      {...(raster
        ? {}
        : {
            className,
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": true,
            preserveAspectRatio: "xMidYMid meet",
          })}
      width={size}
      height={size}
      viewBox={DEVPRIMER_MARK_VIEWBOX}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={DEVPRIMER_MARK_TRAIL_PATH} />
      {nodes.map((node) => (
        <circle
          key={`${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill={fill}
          stroke="none"
        />
      ))}
    </svg>
  );
}