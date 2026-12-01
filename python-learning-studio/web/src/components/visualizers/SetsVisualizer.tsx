import { useMemo, useState } from 'react';

type SetOp = 'union' | 'intersection' | 'difference' | 'symdiff';

const SET_A = [1, 2, 3, 4, 5];
const SET_B = [4, 5, 6, 7, 8];

export function SetsVisualizer() {
  const [op, setOp] = useState<SetOp>('intersection');

  const { result, label, formula } = useMemo(() => {
    const aOnly = SET_A.filter((x) => !SET_B.includes(x));
    const both = SET_A.filter((x) => SET_B.includes(x));
    const bOnly = SET_B.filter((x) => !SET_A.includes(x));

    switch (op) {
      case 'union':
        return {
          result: [...aOnly, ...both, ...bOnly],
          label: 'Union (All unique elements from A and B)',
          formula: 'A | B',
        };
      case 'intersection':
        return {
          result: both,
          label: 'Intersection (Elements in BOTH A and B)',
          formula: 'A & B',
        };
      case 'difference':
        return {
          result: aOnly,
          label: 'Difference (Elements in A that are NOT in B)',
          formula: 'A - B',
        };
      case 'symdiff':
        return {
          result: [...aOnly, ...bOnly],
          label: 'Symmetric Difference (In A or B, excluding both)',
          formula: 'A ^ B',
        };
    }
  }, [op]);

  const highlightAOnly = op === 'union' || op === 'difference' || op === 'symdiff';
  const highlightBoth = op === 'union' || op === 'intersection';
  const highlightBOnly = op === 'union' || op === 'symdiff';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {(
          [
            { id: 'union', text: 'Union (A | B)' },
            { id: 'intersection', text: 'Intersection (A & B)' },
            { id: 'difference', text: 'Difference (A - B)' },
            { id: 'symdiff', text: 'Sym Diff (A ^ B)' },
          ] as const
        ).map((btn) => (
          <button
            key={btn.id}
            type="button"
            className={`btn btn-sm ${op === btn.id ? 'btn-primary' : ''}`}
            onClick={() => setOp(btn.id)}
          >
            {btn.text}
          </button>
        ))}
      </div>

      {/* Interactive SVG Venn Diagram */}
      <div
        style={{
          padding: 16,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 420 220" style={{ width: '100%', maxWidth: 460, height: 'auto' }} role="img" aria-label="Sets Venn Diagram">
          {/* Circle A */}
          <circle
            cx="155"
            cy="110"
            r="82"
            fill={highlightAOnly ? 'rgba(79, 70, 229, 0.25)' : 'rgba(148, 163, 184, 0.12)'}
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
          {/* Circle B */}
          <circle
            cx="265"
            cy="110"
            r="82"
            fill={highlightBOnly ? 'rgba(13, 148, 136, 0.25)' : 'rgba(148, 163, 184, 0.12)'}
            stroke="var(--teal)"
            strokeWidth="2.5"
          />
          {/* Intersection Lens */}
          <clipPath id="clipA">
            <circle cx="155" cy="110" r="82" />
          </clipPath>
          <circle
            cx="265"
            cy="110"
            r="82"
            clipPath="url(#clipA)"
            fill={highlightBoth ? 'rgba(217, 119, 6, 0.35)' : 'rgba(15, 23, 42, 0.08)'}
          />

          <text x="108" y="45" fill="var(--accent)" fontSize="13" fontWeight="700">
            Set A
          </text>
          <text x="275" y="45" fill="var(--teal)" fontSize="13" fontWeight="700">
            Set B
          </text>

          {/* A only */}
          <text x="115" y="102" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="monospace">
            1, 2
          </text>
          <text x="115" y="124" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="monospace">
            3
          </text>

          {/* Both */}
          <text x="210" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="15" fontWeight="800" fontFamily="monospace">
            4, 5
          </text>

          {/* B only */}
          <text x="305" y="102" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="monospace">
            6, 7
          </text>
          <text x="305" y="124" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="monospace">
            8
          </text>
        </svg>
      </div>

      <div className="mono" style={{ padding: 14, borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', fontSize: '0.88rem' }}>
        <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
        <div>
          <strong>{formula}</strong> → <span style={{ color: 'var(--teal)', fontWeight: 700 }}>{`{${result.join(', ')}}`}</span>
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 6 }}>
          Note: Empty set is <strong>set()</strong> — never <strong>{'{}'}</strong> (which creates a dict).
        </div>
      </div>
    </div>
  );
}
