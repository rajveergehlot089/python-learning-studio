import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

interface CalloutCardsProps {
  keyTakeaways: string[];
  commonMistake: string;
  durationFrames: number;
}

export const CalloutCards: React.FC<CalloutCardsProps> = ({
  keyTakeaways,
  commonMistake,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const takeawaysStart = Math.floor(durationFrames * 0.28);
  const mistakeStart = Math.floor(durationFrames * 0.58);

  const takeawaysSpring = spring({
    frame: frame - takeawaysStart,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const mistakeSpring = spring({
    frame: frame - mistakeStart,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const takeawaysY = interpolate(takeawaysSpring, [0, 1], [18, 0]);
  const mistakeY = interpolate(mistakeSpring, [0, 1], [18, 0]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Key Takeaways */}
      <div
        style={{
          backgroundColor: "rgba(16, 185, 129, 0.08)",
          border: `1px solid rgba(16, 185, 129, 0.32)`,
          borderRadius: 16,
          padding: "18px 22px",
          opacity: takeawaysSpring,
          transform: `translateY(${takeawaysY}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 12,
          }}
        >
          <CheckCircle2 size={22} color={COLORS.emerald} />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.emerald,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Key Takeaways
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {keyTakeaways.map((item, idx) => {
            const itemDelay = takeawaysStart + idx * 24;
            const itemSpring = spring({
              frame: frame - itemDelay,
              fps,
              config: { damping: 20, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  opacity: itemSpring,
                  transform: `translateX(${interpolate(itemSpring, [0, 1], [12, 0])}px)`,
                }}
              >
                <span
                  style={{
                    color: COLORS.emerald,
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  ▸
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 19,
                    fontWeight: 500,
                    color: COLORS.text,
                    lineHeight: 1.4,
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Common Mistake */}
      <div
        style={{
          backgroundColor: "rgba(244, 63, 94, 0.09)",
          border: `1px solid rgba(244, 63, 94, 0.36)`,
          borderRadius: 16,
          padding: "16px 22px",
          opacity: mistakeSpring,
          transform: `translateY(${mistakeY}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 8,
          }}
        >
          <AlertTriangle size={22} color={COLORS.coral} />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.coral,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Common Mistake to Avoid
          </span>
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 19,
            fontWeight: 500,
            color: "#FFE4E6",
            lineHeight: 1.42,
          }}
        >
          {commonMistake}
        </div>
      </div>
    </div>
  );
};
