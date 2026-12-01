import React from "react";
import { Terminal } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

interface AnimatedTerminalProps {
  output: string;
  durationFrames: number;
}

export const AnimatedTerminal: React.FC<AnimatedTerminalProps> = ({
  output,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Reveal in the second half of the scene so code is readable first
  const startFrame = Math.floor(durationFrames * 0.45);
  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 115 },
  });

  const lines = output.split("\n");
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        backgroundColor: "#070B14",
        border: `1px solid ${COLORS.border}`,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 14px 32px rgba(0, 0, 0, 0.42)",
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 18px",
          backgroundColor: "#0F172A",
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Terminal size={18} color={COLORS.emerald} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: COLORS.emerald,
              letterSpacing: "0.04em",
            }}
          >
            TERMINAL OUTPUT
          </span>
        </div>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            color: COLORS.textMuted,
          }}
        >
          $ python3 main.py
        </span>
      </div>

      <div style={{ padding: "16px 20px", minHeight: 110 }}>
        {lines.map((line, idx) => {
          const lineStart = startFrame + 18 + idx * 18;
          const lineSpring = spring({
            frame: frame - lineStart,
            fps,
            config: { damping: 20, stiffness: 130 },
          });
          const isComment = line.trim().startsWith("#");

          return (
            <div
              key={idx}
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                lineHeight: 1.55,
                color: isComment ? COLORS.cyan : "#A7F3D0",
                opacity: lineSpring,
                transform: `translateX(${interpolate(lineSpring, [0, 1], [8, 0])}px)`,
              }}
            >
              {line}
              {idx === lines.length - 1 && (
                <span
                  style={{
                    display: "inline-block",
                    width: 10,
                    height: 22,
                    backgroundColor: COLORS.emerald,
                    marginLeft: 8,
                    verticalAlign: "middle",
                    opacity: cursorVisible ? 1 : 0,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
