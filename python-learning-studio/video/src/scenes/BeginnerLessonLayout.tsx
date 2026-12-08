import React from "react";
import { AbsoluteFill, Audio, Series, staticFile, useCurrentFrame, interpolate } from "remotion";
import { AnimatedCodeBlock } from "../components/AnimatedCodeBlock";
import { AnimatedTerminal } from "../components/AnimatedTerminal";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { ChapterHeader } from "../components/ChapterHeader";
import { COLORS } from "../theme";
import type { MergedScene, StepTiming } from "../types";

interface BeginnerLessonLayoutProps {
  scene: MergedScene;
  totalScenes: number;
}

const StepSlide: React.FC<{
  step: StepTiming;
  stepIndex: number;
  totalSteps: number;
  filename: string;
  langLabel: string;
}> = ({ step, stepIndex, totalSteps, filename, langLabel }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 106,
        left: 56,
        right: 56,
        bottom: 148,
        display: "grid",
        gridTemplateColumns: "0.95fr 1.05fr",
        gap: 34,
        alignItems: "start",
        opacity: fadeIn,
      }}
    >
      {/* Left: Step Badge + Plain-Language Explanation */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span
            style={{
              background: "rgba(56, 189, 248, 0.14)",
              border: "1px solid rgba(56, 189, 248, 0.4)",
              color: "#38bdf8",
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Step {stepIndex + 1} of {totalSteps} • {step.badge}
          </span>
          <span
            style={{
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#34d399",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            {langLabel}
          </span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 999,
                background:
                  idx <= stepIndex
                    ? "linear-gradient(90deg, #38bdf8, #10b981)"
                    : "rgba(148, 163, 184, 0.2)",
              }}
            />
          ))}
        </div>

        <div
          style={{
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid rgba(148, 163, 184, 0.22)",
            borderRadius: 18,
            padding: 26,
            boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
          }}
        >
          <h2
            style={{
              margin: "0 0 14px 0",
              fontSize: 30,
              lineHeight: 1.25,
              color: "#f8fafc",
              fontWeight: 700,
            }}
          >
            {step.title}
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 22,
              lineHeight: 1.55,
              color: "#cbd5e1",
              whiteSpace: "pre-line",
            }}
          >
            {step.explanation}
          </p>
        </div>
      </div>

      {/* Right: Full Working Code + Output */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <AnimatedCodeBlock
          code={step.code}
          durationFrames={step.durationFrames}
          filename={filename}
        />
        <AnimatedTerminal
          output={step.output}
          durationFrames={step.durationFrames}
        />
      </div>
    </div>
  );
};

export const BeginnerLessonLayout: React.FC<BeginnerLessonLayoutProps> = ({ scene, totalScenes }) => {
  const steps = scene.stepsTiming ?? [];
  const langLabel = scene.lang === "english" ? "Simple English" : "Hinglish Teacher";
  const filename = `${scene.baseId ?? scene.id}.py`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 18% 20%, rgba(56, 189, 248, 0.09) 0%, transparent 45%),
          radial-gradient(circle at 84% 78%, rgba(16, 185, 129, 0.08) 0%, transparent 45%),
          linear-gradient(rgba(51, 65, 85, 0.16) 1px, transparent 1px),
          linear-gradient(90deg, rgba(51, 65, 85, 0.16) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
      }}
    >
      <Audio src={staticFile(scene.audioFile)} />

      <Series>
        {steps.map((step, idx) => (
          <Series.Sequence key={`${scene.id}-step-${idx}`} durationInFrames={step.durationFrames}>
            <StepSlide
              step={step}
              stepIndex={idx}
              totalSteps={steps.length}
              filename={filename}
              langLabel={langLabel}
            />
          </Series.Sequence>
        ))}
      </Series>

      <ChapterHeader
        sceneNumber={scene.number}
        totalScenes={totalScenes}
        title={scene.title}
        classRef={scene.classRef}
        durationFrames={scene.durationFrames}
      />

      <CaptionsOverlay captions={scene.captions} />
    </AbsoluteFill>
  );
};
