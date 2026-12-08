import React from "react";
import { Composition, Series } from "remotion";
import { FPS, SCENES, TOTAL_FRAMES } from "./data";
import { FoundationSceneLayout } from "./scenes/FoundationSceneLayout";
import { BeginnerLessonLayout } from "./scenes/BeginnerLessonLayout";
import { SceneLayout } from "./scenes/SceneLayout";
import { VIDEO_CONFIG } from "./theme";
import foundationClassesJson from "./foundation-classes.json";
import foundationManifestJson from "./foundation-manifest.json";
import hinglishScenesJson from "./scenes-hinglish.json";
import hinglishManifestJson from "./timing-manifest-hinglish.json";
import type { MergedScene, ScenesJson, TimingManifest } from "./types";

const hManifest = hinglishManifestJson as TimingManifest;
const hContent = hinglishScenesJson as ScenesJson;
const HINGLISH_SCENES: MergedScene[] = hManifest.scenes.map((timing) => {
  const matched = hContent.scenes.find((c) => c.id === timing.id) ?? hContent.scenes[0];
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

const MasterclassHinglishSeries: React.FC = () => {
  return (
    <Series>
      {HINGLISH_SCENES.map((scene) => (
        <Series.Sequence key={scene.id} durationInFrames={scene.durationFrames}>
          <SceneLayout scene={scene} />
        </Series.Sequence>
      ))}
    </Series>
  );
};

const FOUNDATION_SCENES: MergedScene[] = foundationManifestJson.classes.map((timing: any) => {
  const matched = foundationClassesJson.classes.find((c) => c.id === (timing.baseId ?? timing.id))!;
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
          component={() =>
            fScene.stepsTiming && fScene.stepsTiming.length > 0 ? (
              <BeginnerLessonLayout scene={fScene} totalScenes={FOUNDATION_SCENES.length} />
            ) : (
              <FoundationSceneLayout scene={fScene} />
            )
          }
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

      <Composition
        id="MasterclassHinglish"
        component={MasterclassHinglishSeries}
        durationInFrames={hManifest.totalFrames}
        fps={hManifest.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
