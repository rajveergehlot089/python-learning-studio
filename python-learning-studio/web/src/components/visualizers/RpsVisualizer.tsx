import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

type Move = 'rock' | 'paper' | 'scissor';

interface RoundRecord {
  round: number;
  user: Move;
  bot: Move;
  outcome: 'win' | 'lose' | 'draw';
}

const MOVES: { id: Move; label: string; emoji: string }[] = [
  { id: 'rock', label: 'Rock', emoji: '🪨' },
  { id: 'paper', label: 'Paper', emoji: '📄' },
  { id: 'scissor', label: 'Scissor', emoji: '✂️' },
];

export function RpsVisualizer() {
  const [rounds, setRounds] = useState<RoundRecord[]>([]);
  const [userScore, setUserScore] = useState(0);
  const [botScore, setBotScore] = useState(0);

  const isFinished = rounds.length >= 3;

  const playRound = (userMove: Move) => {
    if (isFinished) return;
    const choices: Move[] = ['rock', 'paper', 'scissor'];
    const botMove = choices[Math.floor(Math.random() * choices.length)];

    let outcome: 'win' | 'lose' | 'draw' = 'lose';
    if (userMove === botMove) {
      outcome = 'draw';
    } else if (
      (userMove === 'rock' && botMove === 'scissor') ||
      (userMove === 'scissor' && botMove === 'paper') ||
      (userMove === 'paper' && botMove === 'rock')
    ) {
      outcome = 'win';
      setUserScore((s) => s + 1);
    } else {
      setBotScore((s) => s + 1);
    }

    setRounds((prev) => [
      ...prev,
      { round: prev.length + 1, user: userMove, bot: botMove, outcome },
    ]);
  };

  const resetGame = () => {
    setRounds([]);
    setUserScore(0);
    setBotScore(0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Scoreboard */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          padding: 16,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
        }}
      >
        <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
          Round: {Math.min(rounds.length + 1, 3)} / 3
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: '1.05rem', fontWeight: 800 }}>
          <span style={{ color: 'var(--teal)' }}>You: {userScore}</span>
          <span style={{ color: 'var(--rose)' }}>Bot: {botScore}</span>
        </div>
        <button type="button" className="btn btn-sm" onClick={resetGame}>
          <RotateCcw size={14} /> New 3-Round Match
        </button>
      </div>

      {/* Move Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        {MOVES.map((m) => (
          <motion.button
            key={m.id}
            type="button"
            whileTap={{ scale: 0.96 }}
            disabled={isFinished}
            className="btn btn-primary"
            onClick={() => playRound(m.id)}
            style={{ flex: '1 1 130px', padding: '14px 18px', fontSize: '1rem' }}
          >
            <span>{m.emoji}</span>
            <span>{m.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Round History */}
      {rounds.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rounds.map((r) => (
            <motion.div
              key={r.round}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <span className="mono" style={{ fontSize: '0.86rem' }}>
                Round {r.round}: You (<strong>{r.user}</strong>) vs Bot (<strong>{r.bot}</strong>)
              </span>
              <span
                className={`badge ${
                  r.outcome === 'win'
                    ? 'badge-teal'
                    : r.outcome === 'lose'
                      ? 'badge-rose'
                      : 'badge-amber'
                }`}
              >
                {r.outcome === 'win' ? 'You Win' : r.outcome === 'lose' ? 'Bot Wins' : 'Draw'}
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {isFinished && (
        <div
          style={{
            padding: 16,
            borderRadius: 'var(--radius-md)',
            background: userScore > botScore ? 'var(--teal-soft)' : userScore < botScore ? 'var(--rose-soft)' : 'var(--amber-soft)',
            fontWeight: 700,
            textAlign: 'center',
            fontSize: '1.05rem',
          }}
        >
          {userScore > botScore
            ? `Match Result: You won ${userScore} – ${botScore}!`
            : userScore < botScore
              ? `Match Result: Bot won ${botScore} – ${userScore}!`
              : `Match Result: It's a ${userScore} – ${botScore} tie!`}
        </div>
      )}
    </div>
  );
}
