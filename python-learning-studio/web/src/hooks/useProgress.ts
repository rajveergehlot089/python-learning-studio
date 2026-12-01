import { useCallback, useEffect, useMemo, useState } from 'react';
import { courseData } from '../data/courseData';
import type { AppView, ProgressState } from '../types/course';

const STORAGE_KEY = 'pls_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedChapters: [],
  completedExercises: [],
  quizScores: {},
  lastVideoTime: 0,
  lastSceneIndex: 0,
  lastChapterId: 'chapter-1',
  lastView: 'home',
};

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      const completedChapters = exists
        ? prev.completedChapters.filter((id) => id !== chapterId)
        : [...prev.completedChapters, chapterId];
      return { ...prev, completedChapters };
    });
  }, []);

  const toggleExerciseComplete = useCallback((exerciseId: string) => {
    setProgress((prev) => {
      const exists = prev.completedExercises.includes(exerciseId);
      const completedExercises = exists
        ? prev.completedExercises.filter((id) => id !== exerciseId)
        : [...prev.completedExercises, exerciseId];
      return { ...prev, completedExercises };
    });
  }, []);

  const saveQuizScore = useCallback((quizId: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [quizId]: {
          score,
          total,
          completedAt: new Date().toISOString(),
        },
      },
    }));
  }, []);

  const saveVideoPosition = useCallback((time: number, sceneIndex?: number) => {
    setProgress((prev) => ({
      ...prev,
      lastVideoTime: Math.max(0, Math.floor(time)),
      lastSceneIndex: typeof sceneIndex === 'number' ? sceneIndex : prev.lastSceneIndex,
    }));
  }, []);

  const setLastLocation = useCallback((view: AppView, chapterId?: string) => {
    setProgress((prev) => ({
      ...prev,
      lastView: view,
      lastChapterId: chapterId ?? prev.lastChapterId,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const stats = useMemo(() => {
    const totalChapters = courseData.chapters.length;
    const totalExercises = courseData.chapters.reduce((acc, ch) => acc + ch.practiceTasks.length, 0);
    const totalQuizzes = courseData.chapters.length + 1; // 5 chapter quizzes + 1 final test

    const doneChapters = progress.completedChapters.length;
    const doneExercises = progress.completedExercises.length;
    const doneQuizzes = Object.keys(progress.quizScores).length;

    const totalItems = totalChapters + totalExercises + totalQuizzes;
    const doneItems = doneChapters + doneExercises + doneQuizzes;
    const overallPercent = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    return {
      totalChapters,
      doneChapters,
      totalExercises,
      doneExercises,
      totalQuizzes,
      doneQuizzes,
      overallPercent,
    };
  }, [progress]);

  return {
    progress,
    stats,
    toggleChapterComplete,
    toggleExerciseComplete,
    saveQuizScore,
    saveVideoPosition,
    setLastLocation,
    resetProgress,
  };
}
