import timingManifestJson from "./timing-manifest.json";
import scenesJson from "./scenes.json";
import type {
  MergedScene,
  ScenesJson,
  TimingManifest,
} from "./types";

const manifest = timingManifestJson as TimingManifest;
const content = scenesJson as ScenesJson;

export const COURSE_TITLE = manifest.courseTitle;
export const FPS = manifest.fps;
export const TOTAL_SCENES = manifest.totalScenes;
export const TOTAL_FRAMES = manifest.totalFrames;

export const SCENES: MergedScene[] = manifest.scenes.map((timing) => {
  const matched = content.scenes.find((c) => c.id === timing.id);
  if (!matched) {
    throw new Error(`Missing scene content for ${timing.id}`);
  }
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
