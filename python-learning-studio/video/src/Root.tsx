import React from "react";
import { Composition, Series } from "remotion";
import { FPS, SCENES, TOTAL_FRAMES } from "./data";
import { FoundationSceneLayout } from "./scenes/FoundationSceneLayout";
import { SceneLayout } from "./scenes/SceneLayout";
import { VIDEO_CONFIG } from "./theme";
import foundationClassesJson from "./foundation-classes.json";
import foundationManifestJson from "./foundation-manifest.json";
import type { MergedScene } from "./types";

const FOUNDATION_SCENES: MergedScene[] = foundationManifestJson.classes.map((timing) => {
  const matched = foundationClassesJson.classes.find((c) => c.id === timing.id)!;
  return {
    ...timing,
    classRef: matched.classRef,
    narration: matched.narration,
    codeSnippet: matched.codeSnippet,
    expectedOutput: matched.expectedOutput,
    keyTakeaways: matched.keyTakeaways,
    commonMistake: matched.commonMistake,
  };
});

const MasterclassSeries: React.FC = () => {
  return (
    <Series>
      {SCENES.map((scene) => (
        <Series.Sequence key={scene.id} durationInFrames={scene.durationFrames}>
          <SceneLayout scene={scene} />
        </Series.Sequence>
      ))}
    </Series>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {SCENES.map((scene) => (
        <Composition
          key={scene.id}
          id={scene.id}
          component={() => <SceneLayout scene={scene} />}
          durationInFrames={scene.durationFrames}
          fps={FPS}
          width={VIDEO_CONFIG.width}
          height={VIDEO_CONFIG.height}
        />
      ))}

      {FOUNDATION_SCENES.map((fScene) => (
        <Composition
          key={fScene.id}
          id={fScene.id}
          component={() => <FoundationSceneLayout scene={fScene} />}
          durationInFrames={fScene.durationFrames}
          fps={FPS}
          width={VIDEO_CONFIG.width}
          height={VIDEO_CONFIG.height}
        />
      ))}

      <Composition
        id="Masterclass"
        component={MasterclassSeries}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
