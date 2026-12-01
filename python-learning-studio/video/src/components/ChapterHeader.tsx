import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

interface ChapterHeaderProps {
  sceneNumber: number;
  totalScenes: number;
  title: string;
  classRef: string;
  durationFrames: number;
}

export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  sceneNumber,
  totalScenes,
  title,
  classRef,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const translateY = interpolate(enter, [0, 1], [-24, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const sceneProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationFrames)));
  const overallProgress = ((sceneNumber - 1 + sceneProgress) / totalScenes) * 100;
  const paddedScene = String(sceneNumber).padStart(2, "0");

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 82,
        padding: "0 56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "rgba(9, 14, 26, 0.92)",
        borderBottom: `1px solid ${COLORS.border}`,
        transform: `translateY(${translateY}px)`,
        opacity,
        zIndex: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 10,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            border: `1px solid rgba(56, 189, 248, 0.35)`,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: COLORS.cyan,
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.cyan,
              letterSpacing: "0.04em",
            }}
          >
            SCENE {paddedScene} / {totalScenes}
          </span>
        </div>

        <div
          style={{
            padding: "7px 14px",
            borderRadius: 8,
            backgroundColor: "rgba(245, 158, 11, 0.12)",
            border: `1px solid rgba(245, 158, 11, 0.3)`,
            fontFamily: FONTS.sans,
            fontSize: 16,
            fontWeight: 600,
            color: COLORS.amber,
          }}
        >
          {classRef}
        </div>
      </div>

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 28,
          fontWeight: 800,
          color: COLORS.text,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 16,
            fontWeight: 600,
            color: COLORS.textMuted,
          }}
        >
          Python Learning Studio
        </div>
        <div
          style={{
            width: 180,
            height: 8,
            borderRadius: 999,
            backgroundColor: COLORS.surface,
            overflow: "hidden",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              width: `${overallProgress}%`,
              height: "100%",
              backgroundColor: COLORS.emerald,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </div>
  );
};
