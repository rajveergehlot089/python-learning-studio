import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Code2,
  Cpu,
  Eye,
  EyeOff,
  Lightbulb,
  Terminal,
} from 'lucide-react';
import { CHAPTER_VISUALIZERS, courseData } from '../data/courseData';
import { CHAPTER_TEACHING_EXTRAS } from '../data/teachingExtras';
import type { ProgressState, VisualizerId } from '../types/course';

interface ChapterViewProps {
  activeChapterId: string;
  progress: ProgressState;
  onSelectChapter: (chapterId: string) => void;
  onToggleChapterComplete: (chapterId: string) => void;
  onToggleExerciseComplete: (exerciseId: string) => void;
  onOpenVisualizer: (vizId: VisualizerId) => void;
  onOpenInPlayground: (code: string) => void;
  onOpenQuiz: (chapterId: string) => void;
}

export function ChapterView({
  activeChapterId,
  progress,
  onSelectChapter,
  onToggleChapterComplete,
  onToggleExerciseComplete,
  onOpenVisualizer,
  onOpenInPlayground,
  onOpenQuiz,
}: ChapterViewProps) {
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [taskAnswers, setTaskAnswers] = useState<Record<string, string>>({});
  const [taskChecks, setTaskChecks] = useState<Record<string, { ok: boolean; message: string }>>({});

  const chapters = courseData.chapters;
  const currentIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId),
  );
  const chapter = chapters[currentIdx] ?? chapters[0];
  const teachingExtra = CHAPTER_TEACHING_EXTRAS[chapter.id];
  const isCompleted = progress.completedChapters.includes(chapter.id);
  const visualizers = CHAPTER_VISUALIZERS[chapter.id] ?? [];

  const toggleSolution = (taskId: string) => {
    setOpenSolutions((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };
  const toggleHint = (taskId: string) => {
    setOpenHints((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const handleCheckTaskAnswer = (taskId: string, solution: string, alreadyDone: boolean) => {
    const trimmed = (taskAnswers[taskId] ?? '').trim();
    if (!trimmed) {
      setTaskChecks((prev) => ({
        ...prev,
        [taskId]: { ok: false, message: 'Please write your Python solution before checking.' },
      }));
      return;
    }
    const stripComments = (s: string) => s.replace(/#.*$/gm, '');
    const generic = new Set(['print', 'if', 'else', 'elif', 'for', 'in', 'def', 'return', 'and', 'or', 'not']);
    const solTokens = Array.from(
      new Set(
        (stripComments(solution).match(/[a-zA-Z_][a-zA-Z0-9_]*|\d+/g) || []).filter(
          (t) => t.length > 1 && !generic.has(t),
        ),
      ),
    );
    const checkTokens = solTokens.length > 0 ? solTokens : (solution.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) || []);
    const userNorm = stripComments(trimmed).toLowerCase();
    const missing = checkTokens.filter((t) => !userNorm.includes(t.toLowerCase()));
    const matchedCount = checkTokens.length - missing.length;
    const ratio = checkTokens.length > 0 ? matchedCount / checkTokens.length : 1;

    if (ratio >= 0.6) {
      setTaskChecks((prev) => ({
        ...prev,
        [taskId]: { ok: true, message: 'Great job! Your solution covers the key Python logic — task marked completed.' },
      }));
      if (!alreadyDone) onToggleExerciseComplete(taskId);
    } else {
      const hints = missing.slice(0, 3).join(', ');
      setTaskChecks((prev) => ({
        ...prev,
        [taskId]: {
          ok: false,
          message: `Not quite yet (${matchedCount}/${checkTokens.length} key concepts). Try including: ${hints}`,
        },
      }));
    }
  };

  return (
    <div className="chapter-layout">
      {/* Sidebar */}
      <aside className="chapter-sidebar" aria-label="Chapter list">
        <div className="card card-pad" style={{ padding: 14 }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: 10 }}>
            Course Chapters (23–27)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {chapters.map((ch) => {
              const active = ch.id === chapter.id;
              const done = progress.completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border-subtle)'}`,
                    background: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.8 }}>
                      Ch. {ch.number} · {ch.classDate}
                    </div>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{ch.title}</div>
                  </div>
                  {done ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                  ) : (
                    <Circle size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Chapter Content */}
      <motion.div
        key={chapter.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
      >
        {/* Header Card */}
        <div className="card card-pad">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-accent">Chapter {chapter.number}</span>
              <span className="badge">{chapter.classDate}</span>
              {isCompleted && (
                <span className="badge badge-teal">
                  <CheckCircle2 size={12} /> Completed
                </span>
              )}
            </div>

            <button
              type="button"
              className={`btn btn-sm ${isCompleted ? 'btn-teal' : 'btn-primary'}`}
              onClick={() => onToggleChapterComplete(chapter.id)}
            >
              <CheckCircle2 size={15} />
              <span>{isCompleted ? 'Chapter Completed' : 'Mark Chapter Complete'}</span>
            </button>
          </div>

          <h1 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', fontWeight: 800, margin: '0 0 6px', letterSpacing: '-0.02em' }}>
            {chapter.title}
          </h1>
          <p className="muted-text" style={{ margin: '0 0 16px', fontSize: '0.95rem' }}>
            {chapter.subtitle}
          </p>

          <div
            style={{
              padding: 16,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-subtle)',
              borderLeft: '4px solid var(--accent)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.84rem', marginBottom: 6, color: 'var(--accent)' }}>
              <Lightbulb size={15} />
              <span>Simple Explanation</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.93rem', lineHeight: 1.65 }}>
              {chapter.simpleExplanation}
            </p>
          </div>

          {visualizers.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 16 }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Interactive Visualizers:
              </span>
              {visualizers.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onOpenVisualizer(v.id)}
                >
                  <Cpu size={14} style={{ color: 'var(--accent)' }} />
                  <span>{v.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Syntax Examples */}
        <div className="card card-pad">
          <h2 className="section-title">Syntax Quick Reference</h2>
          <div className="grid-2">
            {chapter.syntaxExamples.map((ex) => (
              <div
                key={ex.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>{ex.label}</span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onOpenInPlayground(ex.code)}
                  >
                    <Code2 size={13} /> Try
                  </button>
                </div>
                <pre className="code-block">{ex.code}</pre>
              </div>
            ))}
          </div>
        </div>

        {/* Working Code + Verified Output + Line-by-line */}
        <div className="card card-pad">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Verified Working Example
            </h2>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => onOpenInPlayground(chapter.code)}
            >
              <Code2 size={14} />
              <span>Run in Playground</span>
            </button>
          </div>

          <pre className="code-block" style={{ marginBottom: 14 }}>
            {chapter.code}
          </pre>

          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              marginBottom: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal)', marginBottom: 6 }}>
              <Terminal size={14} />
              <span>Verified Python 3 Output</span>
            </div>
            <pre className="mono" style={{ margin: 0, fontSize: '0.86rem', whiteSpace: 'pre-wrap' }}>
              {chapter.expectedOutput}
            </pre>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 10px' }}>
            Line-by-Line Breakdown
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {chapter.lineByLineExplanation.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(180px, 0.9fr) minmax(0, 1.3fr)',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  alignItems: 'center',
                }}
              >
                <code className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent)', wordBreak: 'break-word' }}>
                  {item.line}
                </code>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {item.explanation}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="card card-pad">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <AlertTriangle size={18} style={{ color: 'var(--amber)' }} />
            <h2 className="section-title" style={{ margin: 0 }}>
              Common Beginner Mistakes
            </h2>
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {chapter.commonMistakes.map((mistake, idx) => (
              <li key={idx} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {mistake}
              </li>
            ))}
          </ul>
        </div>

        {/* Practice Tasks */}
        <div className="card card-pad">
          <h2 className="section-title">Practice Tasks</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {chapter.practiceTasks.map((task) => {
              const isOpen = !!openSolutions[task.id];
              const taskDone = progress.completedExercises.includes(task.id);
              return (
                <div
                  key={task.id}
                  style={{
                    padding: 16,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>
                      {task.title}
                    </h3>
                    {taskDone && (
                      <span className="badge badge-teal">
                        <CheckCircle2 size={13} style={{ marginRight: 4 }} />
                        Completed
                      </span>
                    )}
                  </div>
                  <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {task.prompt}
                  </p>
                  <textarea
                    value={taskAnswers[task.id] ?? ''}
                    onChange={(e) =>
                      setTaskAnswers((prev) => ({ ...prev, [task.id]: e.target.value }))
                    }
                    placeholder="Write your Python solution here..."
                    aria-label={`Answer for ${task.title}`}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      background: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      fontFamily: 'monospace',
                      fontSize: '0.85rem',
                      marginBottom: 10,
                      resize: 'vertical',
                    }}
                  />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => handleCheckTaskAnswer(task.id, task.solution, taskDone)}
                    >
                      <CheckCircle2 size={14} />
                      <span>Check Answer</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => toggleHint(task.id)}
                    >
                      <Lightbulb size={14} />
                      <span>{openHints[task.id] ? 'Hide Hint' : 'Show Hint'}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => toggleSolution(task.id)}
                    >
                      {isOpen ? <EyeOff size={14} /> : <Eye size={14} />}
                      <span>{isOpen ? 'Hide Solution' : 'Show Solution'}</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => onOpenInPlayground(task.solution)}
                    >
                      <Code2 size={14} />
                      <span>Try in Playground</span>
                    </button>
                  </div>
                  {taskChecks[task.id] && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${taskChecks[task.id].ok ? 'var(--success, #10b981)' : '#f43f5e'}`,
                        color: taskChecks[task.id].ok ? 'var(--success, #10b981)' : '#f43f5e',
                        fontSize: '0.84rem',
                      }}
                    >
                      {taskChecks[task.id].message}
                    </div>
                  )}
                  {openHints[task.id] && teachingExtra && (
                    <div
                      style={{
                        marginTop: 10,
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--amber-soft)',
                        fontSize: '0.86rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <strong>Hint:</strong> {teachingExtra.hintFallback}
                    </div>
                  )}
                  {isOpen && (
                    <pre className="code-block" style={{ marginTop: 12 }}>
                      {task.solution}
                    </pre>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {teachingExtra && (
          <div className="card card-pad" style={{ display: 'grid', gap: 14 }}>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '0.96rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Lightbulb size={16} color="var(--amber)" />
                <span>{teachingExtra.analogyTitle}</span>
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {teachingExtra.analogyText}
              </p>
            </div>
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>Quick Revision</h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {teachingExtra.quickRevision.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
          <button
            type="button"
            className="btn"
            disabled={currentIdx === 0}
            onClick={() => onSelectChapter(chapters[currentIdx - 1].id)}
          >
            <ArrowLeft size={15} />
            <span>Previous Chapter</span>
          </button>

          <button
            type="button"
            className="btn btn-teal"
            onClick={() => onOpenQuiz(chapter.id)}
          >
            <span>Take Chapter {chapter.number} Quiz</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            disabled={currentIdx === chapters.length - 1}
            onClick={() => onSelectChapter(chapters[currentIdx + 1].id)}
          >
            <span>Next Chapter</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
