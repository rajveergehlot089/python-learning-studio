import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { VideoPlayerView } from './components/VideoPlayerView';
import { ChapterView } from './components/ChapterView';
import { PlaygroundView } from './components/PlaygroundView';
import { VisualizersView } from './components/VisualizersView';
import { QuizView } from './components/QuizView';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';
import type { AppView, VisualizerId } from './types/course';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    stats,
    toggleChapterComplete,
    toggleExerciseComplete,
    saveQuizScore,
    saveVideoPosition,
    setLastLocation,
  } = useProgress();

  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    progress.lastChapterId || 'chapter-1',
  );
  const [activeVisualizer, setActiveVisualizer] = useState<VisualizerId>('strings');
  const [playgroundExampleId, setPlaygroundExampleId] = useState<string>('scene-02');
  const [externalCode, setExternalCode] = useState<string | null>(null);
  const [initialQuizId, setInitialQuizId] = useState<string>('chapter-1');

  const navigate = useCallback(
    (view: AppView) => {
      setActiveView(view);
      setLastLocation(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const openChapter = useCallback(
    (chapterId: string) => {
      setActiveChapterId(chapterId);
      setActiveView('chapters');
      setLastLocation('chapters', chapterId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const openVisualizer = useCallback(
    (vizId: VisualizerId) => {
      setActiveVisualizer(vizId);
      setActiveView('visualizers');
      setLastLocation('visualizers');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const openPlaygroundWithCode = useCallback(
    (code: string) => {
      setExternalCode(code);
      setActiveView('playground');
      setLastLocation('playground');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const openPlaygroundExample = useCallback(
    (exampleId: string) => {
      setExternalCode(null);
      setPlaygroundExampleId(exampleId);
      setActiveView('playground');
      setLastLocation('playground');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const openQuiz = useCallback(
    (quizId: string) => {
      setInitialQuizId(quizId);
      setActiveView('quiz');
      setLastLocation('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastLocation],
  );

  const clearExternalCode = useCallback(() => {
    setExternalCode(null);
  }, []);

  return (
    <div className="app-shell">
      <Navbar
        activeView={activeView}
        onNavigate={navigate}
        overallPercent={stats.overallPercent}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="main-container">
        {activeView === 'home' && (
          <HomeView
            progress={progress}
            stats={stats}
            onNavigate={navigate}
            onOpenChapter={openChapter}
            onOpenVisualizer={openVisualizer}
            onOpenPlaygroundExample={openPlaygroundExample}
          />
        )}

        {activeView === 'video' && (
          <VideoPlayerView
            savedTime={progress.lastVideoTime}
            savedSceneIndex={progress.lastSceneIndex}
            onSavePosition={saveVideoPosition}
            onOpenInPlayground={openPlaygroundWithCode}
          />
        )}

        {activeView === 'chapters' && (
          <ChapterView
            activeChapterId={activeChapterId}
            progress={progress}
            onSelectChapter={openChapter}
            onToggleChapterComplete={toggleChapterComplete}
            onToggleExerciseComplete={toggleExerciseComplete}
            onOpenVisualizer={openVisualizer}
            onOpenInPlayground={openPlaygroundWithCode}
            onOpenQuiz={openQuiz}
          />
        )}

        {activeView === 'playground' && (
          <PlaygroundView
            theme={theme}
            initialExampleId={playgroundExampleId}
            externalCode={externalCode}
            onClearExternalCode={clearExternalCode}
          />
        )}

        {activeView === 'visualizers' && (
          <VisualizersView
            activeVisualizer={activeVisualizer}
            onSelectVisualizer={setActiveVisualizer}
          />
        )}

        {activeView === 'quiz' && (
          <QuizView
            initialQuizId={initialQuizId}
            progress={progress}
            onSaveQuizScore={saveQuizScore}
          />
        )}
      </main>
    </div>
  );
}
export default App;
