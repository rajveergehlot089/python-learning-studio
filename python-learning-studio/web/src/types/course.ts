export type AppView =
  | 'home'
  | 'video'
  | 'chapters'
  | 'playground'
  | 'visualizers'
  | 'quiz';

export type VisualizerId =
  | 'strings'
  | 'lists'
  | 'dictionaries'
  | 'tuples'
  | 'sets'
  | 'modules'
  | 'product-manager'
  | 'rps'
  | 'functions'
  | 'files-exceptions'
  | 'oops';

export interface SyntaxExample {
  label: string;
  code: string;
}

export interface LineExplanation {
  line: string;
  explanation: string;
}

export interface PracticeTask {
  id: string;
  title: string;
  prompt: string;
  solution: string;
}

export type QuestionType = 'mcq' | 'output-prediction' | 'find-the-error';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FinalQuestion extends QuizQuestion {
  classRef: string;
}

export interface Chapter {
  id: string;
  number: number;
  classDate: string;
  title: string;
  subtitle: string;
  simpleExplanation: string;
  syntaxExamples: SyntaxExample[];
  code: string;
  expectedOutput: string;
  lineByLineExplanation: LineExplanation[];
  commonMistakes: string[];
  practiceTasks: PracticeTask[];
  quiz: QuizQuestion[];
}

export interface CourseMetadata {
  title: string;
  cohort: string;
  milestone: string;
  module: string;
  totalChapters: number;
  totalScenes: number;
  language: string;
}

export interface CourseData {
  metadata: CourseMetadata;
  chapters: Chapter[];
  finalRevisionTest: FinalQuestion[];
}

export interface SceneItem {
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

export interface ScenesData {
  courseTitle: string;
  totalScenes: number;
  scenes: SceneItem[];
}

export interface PlaygroundExample {
  id: string;
  number: number;
  title: string;
  classRef: string;
  code: string;
  expectedOutput: string;
  sampleInput?: string;
}

export interface QuizScoreRecord {
  score: number;
  total: number;
  completedAt: string;
}

export interface ProgressState {
  completedChapters: string[];
  completedExercises: string[];
  quizScores: Record<string, QuizScoreRecord>;
  lastVideoTime: number;
  lastSceneIndex: number;
  lastChapterId: string;
  lastView: AppView;
}
