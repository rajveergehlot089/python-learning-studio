import React from "react";
import {
  Scene01Visualizer,
  Scene02Visualizer,
  Scene03Visualizer,
  Scene04Visualizer,
  Scene05Visualizer,
  Scene06Visualizer,
  Scene07Visualizer,
  Scene08Visualizer,
} from "./CoreVisualizers";
import {
  Scene09Visualizer,
  Scene10Visualizer,
  Scene11Visualizer,
  Scene12Visualizer,
  Scene13Visualizer,
  Scene14Visualizer,
} from "./AdvancedVisualizers";
import {
  Scene15Visualizer,
  Scene16Visualizer,
  Scene17Visualizer,
  Scene18Visualizer,
  Scene19Visualizer,
} from "./ModuleExtensionVisualizers";

interface SceneVisualizerProps {
  sceneNumber: number;
  durationFrames: number;
}

export const SceneVisualizer: React.FC<SceneVisualizerProps> = ({
  sceneNumber,
  durationFrames,
}) => {
  switch (sceneNumber) {
    case 1:
      return <Scene01Visualizer durationFrames={durationFrames} />;
    case 2:
      return <Scene02Visualizer durationFrames={durationFrames} />;
    case 3:
      return <Scene03Visualizer durationFrames={durationFrames} />;
    case 4:
      return <Scene04Visualizer durationFrames={durationFrames} />;
    case 5:
      return <Scene05Visualizer durationFrames={durationFrames} />;
    case 6:
      return <Scene06Visualizer durationFrames={durationFrames} />;
    case 7:
      return <Scene07Visualizer durationFrames={durationFrames} />;
    case 8:
      return <Scene08Visualizer durationFrames={durationFrames} />;
    case 9:
      return <Scene09Visualizer durationFrames={durationFrames} />;
    case 10:
      return <Scene10Visualizer durationFrames={durationFrames} />;
    case 11:
      return <Scene11Visualizer durationFrames={durationFrames} />;
    case 12:
      return <Scene12Visualizer durationFrames={durationFrames} />;
    case 13:
      return <Scene13Visualizer durationFrames={durationFrames} />;
    case 14:
      return <Scene14Visualizer durationFrames={durationFrames} />;
    case 15:
      return <Scene15Visualizer durationFrames={durationFrames} />;
    case 16:
      return <Scene16Visualizer durationFrames={durationFrames} />;
    case 17:
      return <Scene17Visualizer durationFrames={durationFrames} />;
    case 18:
      return <Scene18Visualizer durationFrames={durationFrames} />;
    case 19:
    default:
      return <Scene19Visualizer durationFrames={durationFrames} />;
  }
};
