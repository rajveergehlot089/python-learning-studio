import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Gamepad2,
  Play,
  PlayCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { courseData } from '../data/courseData';
import type { AppView, ProgressState, VisualizerId } from '../types/course';

interface HomeViewProps {
  progress: ProgressState;
  stats: {
    totalChapters: number;
    doneChapters: number;
    totalExercises: number;
    doneExercises: number;
    totalQuizzes: number;
    doneQuizzes: number;
    overallPercent: number;
  };
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenVisualizer: (vizId: VisualizerId) => void;
  onOpenPlaygroundExample: (exampleId: string) => void;
}

export function HomeView({
  progress,
  stats,
  onNavigate,
  onOpenChapter,
  onOpenVisualizer,
  onOpenPlaygroundExample,
}: HomeViewProps) {
  const { metadata, chapters } = courseData;
  const lastChapter =
    chapters.find((c) => c.id === progress.lastChapterId) ?? chapters[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
    >
      {/* Hero Banner */}
      <section className="card card-pad" style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
            alignItems: 'center',
          }}
        >
          <span className="badge badge-accent">
            <Sparkles size={13} />
            {metadata.cohort}
          </span>
          <span className="badge">{metadata.milestone}</span>
          <span className="badge">{metadata.module}</span>
          <span className="badge badge-teal">{metadata.language}</span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            margin: '0 0 10px',
            lineHeight: 1.18,
          }}
        >
          Complete Python Data Structures &amp; Built-in Modules Masterclass
        </h1>

        <p
          className="muted-text"
          style={{ maxWidth: 780, fontSize: '1rem', margin: '0 0 22px' }}
        >
          Master Strings, Lists, Dictionaries, Tuples, Sets, and Python Standard Library
          modules (<code className="mono">math</code>, <code className="mono">time</code>,{' '}
          <code className="mono">random</code>) across Classes 23–27 with interactive
          visualizers, live WebAssembly Python execution, and verified quizzes.
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenChapter(lastChapter.id)}
          >
            <Play size={16} />
            <span>
              Resume Learning · Ch. {lastChapter.number}
            </span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onNavigate('video')}
          >
            <PlayCircle size={16} />
            <span>
              {progress.lastVideoTime > 0
                ? `Resume Video (${Math.floor(progress.lastVideoTime / 60)}m ${progress.lastVideoTime % 60}s)`
                : 'Watch Masterclass Video'}
            </span>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onNavigate('playground')}
          >
            <Code2 size={16} />
            <span>Open Python Playground</span>
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div
          style={{
            padding: 16,
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 8,
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            <span>Total Learning Progress</span>
            <span style={{ color: 'var(--accent)' }}>{stats.overallPercent}% Complete</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${stats.overallPercent}%` }} />
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 18,
              marginTop: 10,
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              Chapters: <strong>{stats.doneChapters}/{stats.totalChapters}</strong>
            </span>
            <span>
              Exercises: <strong>{stats.doneExercises}/{stats.totalExercises}</strong>
            </span>
            <span>
              Quizzes &amp; Final Test: <strong>{stats.doneQuizzes}/{stats.totalQuizzes}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* 5 Class Sessions / Chapter Cards */}
      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <h2 className="section-title" style={{ margin: 0 }}>
            5 Class Sessions (Classes 23–27)
          </h2>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onNavigate('chapters')}
          >
            <BookOpen size={14} />
            <span>Browse All Chapters</span>
          </button>
        </div>

        <div className="grid-3">
          {chapters.map((ch) => {
            const isDone = progress.completedChapters.includes(ch.id);
            const quizScore = progress.quizScores[ch.id];
            return (
              <div
                key={ch.id}
                className="card card-pad"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <span className="badge badge-accent">Chapter {ch.number}</span>
                    <span className="badge">{ch.classDate}</span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>
                    {ch.title}
                  </h3>
                  <p className="muted-text" style={{ fontSize: '0.85rem', margin: 0 }}>
                    {ch.subtitle}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem' }}>
                    {isDone ? (
                      <span className="badge badge-teal">
                        <CheckCircle2 size={12} /> Completed
                      </span>
                    ) : (
                      <span className="muted-text">
                        {quizScore ? `Quiz: ${quizScore.score}/${quizScore.total}` : 'In progress'}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onOpenChapter(ch.id)}
                  >
                    <span>Study</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Quick Card to Visualizers */}
          <div
            className="card card-pad"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
              background: 'var(--bg-subtle)',
            }}
          >
            <div>
              <span className="badge badge-amber" style={{ marginBottom: 10 }}>
                <Cpu size={12} /> 8 Interactive Labs
              </span>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 6px' }}>
                Animated Concept Visualizers
              </h3>
              <p className="muted-text" style={{ fontSize: '0.85rem', margin: 0 }}>
                See indexing, slicing, list mutations, dictionary pop, tuple unpacking,
                set Venn diagrams, and built-in modules in action.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onNavigate('visualizers')}
            >
              <span>Explore All 8 Labs</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Mini-Projects */}
      <section>
        <h2 className="section-title">Featured CLI Mini-Projects</h2>
        <div className="grid-2">
          <div className="card card-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="badge badge-teal">
                <ShoppingBag size={13} /> Class 26 Project
              </span>
              <span className="badge">List of Dictionaries</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 8px' }}>
              Menu-Driven Product Manager
            </h3>
            <p className="muted-text" style={{ fontSize: '0.88rem', margin: '0 0 16px' }}>
              Combine a <code className="mono">while True</code> loop with{' '}
              <code className="mono">li = [...]</code> of dictionaries to Add, View, and
              Remove products using <code className="mono">serial_number - 1</code> indexing.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => onOpenVisualizer('product-manager')}
              >
                <span>Launch Interactive Simulator</span>
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onOpenPlaygroundExample('scene-12')}
              >
                <span>Run Python CLI in Playground</span>
              </button>
            </div>
          </div>

          <div className="card card-pad">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="badge badge-accent">
                <Gamepad2 size={13} /> Class 27 Project
              </span>
              <span className="badge">random.choice()</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '0 0 8px' }}>
              3-Round Rock-Paper-Scissors
            </h3>
            <p className="muted-text" style={{ fontSize: '0.88rem', margin: '0 0 16px' }}>
              Battle a Python bot across <code className="mono">range(1, 4)</code> rounds
              with <code className="mono">random.choice()</code>, win-condition branches,
              and a live scoreboard.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => onOpenVisualizer('rps')}
              >
                <span>Play 3-Round Arena</span>
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onOpenPlaygroundExample('scene-14')}
              >
                <span>Run Python Game in Playground</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final Revision Test CTA */}
      <section
        className="card card-pad"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Award size={18} style={{ color: 'var(--amber)' }} />
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              Ready to Test Your Mastery?
            </h3>
          </div>
          <p className="muted-text" style={{ margin: 0, fontSize: '0.88rem' }}>
            Take the 5 Chapter Quizzes and the 10-question Final Revision Test with
            step-by-step explanations.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-teal"
          onClick={() => onNavigate('quiz')}
        >
          <span>Go to Quiz &amp; Practice Centre</span>
          <ArrowRight size={15} />
        </button>
      </section>
    </motion.div>
  );
}
