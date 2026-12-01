import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { AnimatedCodeBlock } from "../components/AnimatedCodeBlock";
import { AnimatedTerminal } from "../components/AnimatedTerminal";
import { CalloutCards } from "../components/CalloutCards";
import { CaptionsOverlay } from "../components/CaptionsOverlay";
import { ChapterHeader } from "../components/ChapterHeader";
import { SceneVisualizer } from "../components/visualizers/SceneVisualizer";
import { TOTAL_SCENES } from "../data";
import { COLORS } from "../theme";
import type { MergedScene } from "../types";

interface SceneLayoutProps {
  scene: MergedScene;
}

export const SceneLayout: React.FC<SceneLayoutProps> = ({ scene }) => {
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

      <ChapterHeader
        sceneNumber={scene.number}
        totalScenes={TOTAL_SCENES}
        title={scene.title}
        classRef={scene.classRef}
        durationFrames={scene.durationFrames}
      />

      {/* Main Content Safe Area (leaves room for top header & bottom captions) */}
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 56,
          right: 56,
          bottom: 148,
          display: "grid",
          gridTemplateColumns: "1.02fr 0.98fr",
          gap: 34,
          alignItems: "start",
        }}
      >
        {/* Left Column: Code + Terminal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <AnimatedCodeBlock
            code={scene.codeSnippet}
            durationFrames={scene.durationFrames}
            filename={`${scene.id}.py`}
          />
          <AnimatedTerminal
            output={scene.expectedOutput}
            durationFrames={scene.durationFrames}
          />
        </div>

        {/* Right Column: Data Structure Visualizer + Callouts */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <SceneVisualizer
            sceneNumber={scene.number}
            durationFrames={scene.durationFrames}
          />
          <CalloutCards
            keyTakeaways={scene.keyTakeaways}
            commonMistake={scene.commonMistake}
            durationFrames={scene.durationFrames}
          />
        </div>
      </div>

      <CaptionsOverlay captions={scene.captions} />
    </AbsoluteFill>
  );
};
