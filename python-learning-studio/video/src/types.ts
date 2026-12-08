export interface CaptionItem {
  startMs: number;
  endMs: number;
  text: string;
}

export interface StepTiming {
  title: string;
  badge: string;
  explanation: string;
  code: string;
  output: string;
  narration: string;
  startFrame: number;
  durationFrames: number;
}

export interface SceneTiming {
  id: string;
  number: number;
  title: string;
  audioFile: string;
  srtFile: string;
  durationSec: number;
  durationFrames: number;
  startSec: number;
  startFrame: number;
  captions: CaptionItem[];
  lang?: "hinglish" | "english";
  baseId?: string;
  stepsTiming?: StepTiming[];
}

export interface TimingManifest {
  courseTitle: string;
  fps: number;
  totalScenes: number;
  totalDurationSec: number;
  totalFrames: number;
  totalVideoSec: number;
  scenes: SceneTiming[];
}

export interface SceneContent {
  id: string;
  number: number;
  title: string;
  classRef: string;
  narration: string;
  codeSnippet: string;
  expectedOutput: string;
  keyTakeaways: string[];
  commonMistake: string;
}

export interface ScenesJson {
  courseTitle: string;
  totalScenes: number;
  scenes: SceneContent[];
}

export interface MergedScene extends SceneTiming {
  classRef: string;
  narration: string;
  codeSnippet: string;
  expectedOutput: string;
  keyTakeaways: string[];
  commonMistake: string;
}
