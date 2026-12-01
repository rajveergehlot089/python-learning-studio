import React from "react";
import { Composition, Series } from "remotion";
import { FPS, SCENES, TOTAL_FRAMES } from "./data";
import { SceneLayout } from "./scenes/SceneLayout";
import { VIDEO_CONFIG } from "./theme";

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
