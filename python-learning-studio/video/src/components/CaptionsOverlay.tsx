import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";
import type { CaptionItem } from "../types";

interface CaptionsOverlayProps {
  captions: CaptionItem[];
}

export const CaptionsOverlay: React.FC<CaptionsOverlayProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activeCaption = captions.find(
    (cap) => currentMs >= cap.startMs && currentMs <= cap.endMs
  );

  if (!activeCaption) {
    return null;
  }

  const fadeIn = interpolate(
    currentMs,
    [activeCaption.startMs, activeCaption.startMs + 140],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fadeOut = interpolate(
    currentMs,
    [activeCaption.endMs - 120, activeCaption.endMs],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 36,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        padding: "0 90px",
        pointerEvents: "none",
        zIndex: 30,
      }}
    >
      <div
        style={{
          maxWidth: 1480,
          padding: "14px 28px",
          borderRadius: 14,
          backgroundColor: "rgba(9, 14, 26, 0.94)",
          border: `1px solid ${COLORS.borderBright}`,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
          opacity,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 27,
            fontWeight: 600,
            lineHeight: 1.4,
            color: COLORS.text,
            letterSpacing: "0.005em",
          }}
        >
          {activeCaption.text}
        </span>
      </div>
    </div>
  );
};
