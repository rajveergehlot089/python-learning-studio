import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { courseData } from '../data/courseData';
import type { ProgressState, QuizQuestion } from '../types/course';

interface QuizViewProps {
  initialQuizId?: string;
  progress: ProgressState;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

export function QuizView({
  initialQuizId,
  progress,
  onSaveQuizScore,
}: QuizViewProps) {
  const [selectedQuizId, setSelectedQuizId] = useState(
    initialQuizId ?? 'chapter-1',
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const quizOptions = useMemo(
    () => [
      ...courseData.chapters.map((ch) => ({
        id: ch.id,
        label: `Ch. ${ch.number} Quiz (${ch.classDate})`,
        title: `Chapter ${ch.number}: ${ch.title}`,
        questions: ch.quiz as QuizQuestion[],
      })),
      {
        id: 'final-revision',
        label: 'Final Revision Test (10 Qs)',
        title: 'Final Revision Test — Classes 23–27 Comprehensive Assessment',
        questions: courseData.finalRevisionTest as QuizQuestion[],
      },
    ],
    [],
  );

  const activeQuiz =
    quizOptions.find((q) => q.id === selectedQuizId) ?? quizOptions[0];

  const answeredCount = activeQuiz.questions.filter(
    (q) => typeof answers[q.id] === 'number',
  ).length;
  const correctCount = activeQuiz.questions.filter(
    (q) => answers[q.id] === q.correctIndex,
  ).length;
  const allAnswered = answeredCount === activeQuiz.questions.length;

  const handleSelectOption = (questionId: string, optIndex: number) => {
    if (typeof answers[questionId] === 'number') return; // lock after answering so explanation is studied
    const nextAnswers = { ...answers, [questionId]: optIndex };
    setAnswers(nextAnswers);

    const nowDone = activeQuiz.questions.every(
      (q) => typeof nextAnswers[q.id] === 'number',
    );
    if (nowDone) {
      const score = activeQuiz.questions.filter(
        (q) => nextAnswers[q.id] === q.correctIndex,
      ).length;
      onSaveQuizScore(activeQuiz.id, score, activeQuiz.questions.length);
    }
  };

  const handleSwitchQuiz = (id: string) => {
    setSelectedQuizId(id);
    setAnswers({});
  };

  const handleRetake = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of activeQuiz.questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  const savedRecord = progress.quizScores[activeQuiz.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div>
        <span className="badge badge-accent" style={{ marginBottom: 6 }}>
          Verified Practice &amp; Assessment
        </span>
        <h1 className="section-title" style={{ margin: 0, fontSize: '1.5rem' }}>
          Quiz &amp; Practice Centre
        </h1>
      </div>

      {/* Quiz Selector Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {quizOptions.map((opt) => {
          const rec = progress.quizScores[opt.id];
          const isActive = opt.id === activeQuiz.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`btn btn-sm ${isActive ? 'btn-primary' : ''}`}
              onClick={() => handleSwitchQuiz(opt.id)}
            >
              <span>{opt.label}</span>
              {rec && (
                <span className="badge badge-teal" style={{ marginLeft: 4 }}>
                  {rec.score}/{rec.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Quiz Header */}
      <div className="card card-pad">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.2rem', fontWeight: 700 }}>
              {activeQuiz.title}
            </h2>
            <p className="muted-text" style={{ margin: 0, fontSize: '0.85rem' }}>
              Answered {answeredCount} / {activeQuiz.questions.length} · Current Score:{' '}
              <strong>{correctCount}</strong>
              {savedRecord && ` · Best Saved: ${savedRecord.score}/${savedRecord.total}`}
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={handleRetake}>
            <RotateCcw size={14} /> Retake Quiz
          </button>
        </div>
      </div>

      {/* Questions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {activeQuiz.questions.map((q, qIdx) => {
          const chosen = answers[q.id];
          const isAnswered = typeof chosen === 'number';
          const isCorrect = chosen === q.correctIndex;

          return (
            <div key={q.id} className="card card-pad">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <span className="badge">Question {qIdx + 1}</span>
                <span
                  className={`badge ${
                    q.type === 'output-prediction'
                      ? 'badge-accent'
                      : q.type === 'find-the-error'
                        ? 'badge-amber'
                        : 'badge-teal'
                  }`}
                >
                  {q.type}
                </span>
              </div>

              <pre
                style={{
                  margin: '0 0 14px',
                  fontFamily: 'inherit',
                  fontSize: '0.96rem',
                  fontWeight: 600,
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.55,
                }}
              >
                {q.question}
              </pre>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {q.options.map((opt, optIdx) => {
                  const isThisChosen = chosen === optIdx;
                  const isThisCorrect = q.correctIndex === optIdx;
                  let borderColor = 'var(--border-strong)';
                  let bg = 'var(--bg-subtle)';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      borderColor = 'var(--teal)';
                      bg = 'var(--teal-soft)';
                    } else if (isThisChosen && !isThisCorrect) {
                      borderColor = 'var(--rose)';
                      bg = 'var(--rose-soft)';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 14px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${borderColor}`,
                        background: bg,
                        color: 'var(--text-primary)',
                        cursor: isAnswered ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        fontSize: '0.88rem',
                        fontWeight: 500,
                      }}
                    >
                      <span>{opt}</span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 size={16} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                      )}
                      {isAnswered && isThisChosen && !isThisCorrect && (
                        <XCircle size={16} style={{ color: 'var(--rose)', flexShrink: 0 }} />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    marginTop: 14,
                    padding: 12,
                    borderRadius: 'var(--radius-sm)',
                    background: isCorrect ? 'var(--teal-soft)' : 'var(--amber-soft)',
                    fontSize: '0.86rem',
                  }}
                >
                  <strong style={{ color: isCorrect ? 'var(--teal)' : 'var(--amber)' }}>
                    {isCorrect ? 'Correct! ' : 'Explanation: '}
                  </strong>
                  <span>{q.explanation}</span>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {allAnswered && (
        <div
          className="card card-pad"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: 'var(--teal-soft)',
            borderColor: 'var(--teal)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Award size={22} style={{ color: 'var(--teal)' }} />
            <div>
              <strong style={{ fontSize: '1.05rem' }}>
                Completed! Score: {correctCount} / {activeQuiz.questions.length} (
                {Math.round((correctCount / activeQuiz.questions.length) * 100)}%)
              </strong>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Your score has been saved to localStorage.
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-sm btn-primary" onClick={handleRetake}>
            <RotateCcw size={14} /> Try Again
          </button>
        </div>
      )}
    </motion.div>
  );
}
