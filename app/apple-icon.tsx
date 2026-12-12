import { ImageResponse } from "next/og";
import {
  DEVPRIMER_MARK_TAB_COLOR,
  DevPrimerMark,
} from "@/components/brand/devprimer-mark";

const APPLE_TOUCH_PX = 180;

export const size = { width: APPLE_TOUCH_PX, height: APPLE_TOUCH_PX };
export const contentType = "image/png";

export default function AppleIcon() {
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
          size={150}
          color={DEVPRIMER_MARK_TAB_COLOR}
        />
      </div>
    ),
    { ...size },
  );
}