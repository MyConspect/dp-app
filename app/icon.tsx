import { ImageResponse } from "next/og";
import {
  DEVPRIMER_MARK_FAVICON_PX,
  DEVPRIMER_MARK_TAB_COLOR,
  DevPrimerMark,
} from "@/components/brand/devprimer-mark";

export const size = {
  width: DEVPRIMER_MARK_FAVICON_PX,
  height: DEVPRIMER_MARK_FAVICON_PX,
};
export const contentType = "image/png";

/** PNG from the same `DevPrimerMark` as the header (Safari does not use SVG favicons). */
export default function Icon() {
  const markPx = 28;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <DevPrimerMark
          raster
          variant="favicon"
          size={markPx}
          color={DEVPRIMER_MARK_TAB_COLOR}
        />
      </div>
    ),
    { ...size },
  );
}