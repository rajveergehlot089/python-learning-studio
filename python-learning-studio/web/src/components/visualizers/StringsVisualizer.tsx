import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Lock } from 'lucide-react';

export function StringsVisualizer() {
  const [word, setWord] = useState('python');
  const [startStr, setStartStr] = useState('0');
  const [endStr, setEndStr] = useState('5');
  const [stepStr, setStepStr] = useState('2');
  const [mutationError, setMutationError] = useState(false);

  const chars = word.split('');

  const { selectedIndices, slicedResult, sliceExpr } = useMemo(() => {
    const len = chars.length;
    const step = parseInt(stepStr, 10) || 1;
    const rawStart = startStr.trim() === '' ? null : parseInt(startStr, 10);
    const rawEnd = endStr.trim() === '' ? null : parseInt(endStr, 10);

    const normalize = (idx: number | null, fallback: number) => {
      if (idx === null || Number.isNaN(idx)) return fallback;
      const resolved = idx < 0 ? len + idx : idx;
      return Math.max(0, Math.min(len, resolved));
    };

    const indices: number[] = [];
    if (step > 0) {
      const s = normalize(rawStart, 0);
      const e = normalize(rawEnd, len);
      for (let i = s; i < e; i += step) {
        if (i >= 0 && i < len) indices.push(i);
      }
    } else if (step < 0) {
      const s =
        rawStart === null || Number.isNaN(rawStart)
          ? len - 1
          : Math.min(len - 1, rawStart < 0 ? len + rawStart : rawStart);
      const e =
        rawEnd === null || Number.isNaN(rawEnd)
          ? -1
          : Math.max(-1, rawEnd < 0 ? len + rawEnd : rawEnd);
      for (let i = s; i > e; i += step) {
        if (i >= 0 && i < len) indices.push(i);
      }
    }

    return {
      selectedIndices: new Set(indices),
      slicedResult: indices.map((i) => chars[i]).join(''),
      sliceExpr: `word[${startStr}:${endStr}:${stepStr}]`,
    };
  }, [chars, startStr, endStr, stepStr]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end' }}>
        <div>
          <label htmlFor="str-word" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4 }}>
            String Value (<code className="mono">word</code>)
          </label>
          <input
            id="str-word"
            type="text"
            maxLength={14}
            value={word}
            onChange={(e) => setWord(e.target.value || 'a')}
            className="mono"
            style={{
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              width: 170,
            }}
          />
        </div>

        <div>
          <label htmlFor="str-start" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4 }}>
            start
          </label>
          <input
            id="str-start"
            type="text"
            value={startStr}
            onChange={(e) => setStartStr(e.target.value)}
            className="mono"
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              width: 70,
            }}
          />
        </div>

        <div>
          <label htmlFor="str-end" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4 }}>
            end (exclusive)
          </label>
          <input
            id="str-end"
            type="text"
            value={endStr}
            onChange={(e) => setEndStr(e.target.value)}
            className="mono"
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              width: 90,
            }}
          />
        </div>

        <div>
          <label htmlFor="str-step" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 4 }}>
            step
          </label>
          <input
            id="str-step"
            type="text"
            value={stepStr}
            onChange={(e) => setStepStr(e.target.value)}
            className="mono"
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              width: 70,
            }}
          />
        </div>
      </div>

      {/* Character Tiles */}
      <div className="tile-row">
        {chars.map((ch, idx) => {
          const negIdx = idx - chars.length;
          const isSelected = selectedIndices.has(idx);
          return (
            <motion.div
              key={`${idx}-${ch}`}
              layout
              className={`char-tile ${isSelected ? 'highlighted' : ''}`}
            >
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 700 }}>
                {idx}
              </div>
              <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 800, margin: '6px 0' }}>
                {ch === ' ' ? '␣' : ch}
              </div>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {negIdx}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          padding: 14,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
        }}
      >
        <div className="mono" style={{ fontSize: '0.95rem' }}>
          <span>{sliceExpr}</span>
          <span style={{ margin: '0 10px', color: 'var(--text-muted)' }}>→</span>
          <strong style={{ color: 'var(--teal)' }}>&quot;{slicedResult}&quot;</strong>
        </div>

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setMutationError(true)}
        >
          <Lock size={14} />
          <span>Try word[0] = &quot;X&quot;</span>
        </button>
      </div>

      {mutationError && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: 12,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--rose-soft)',
            color: 'var(--rose)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.86rem',
          }}
        >
          <AlertCircle size={16} />
          <span className="mono">
            TypeError: &apos;str&apos; object does not support item assignment — strings are immutable!
          </span>
        </motion.div>
      )}
    </div>
  );
}
