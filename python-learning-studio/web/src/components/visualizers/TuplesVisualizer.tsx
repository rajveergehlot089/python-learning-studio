import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Lock, PackageOpen } from 'lucide-react';

const TUPLE_DATA = [10, 20, 30] as const;

export function TuplesVisualizer() {
  const [unpacked, setUnpacked] = useState(false);
  const [mutateError, setMutateError] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => setUnpacked((v) => !v)}
        >
          <PackageOpen size={14} />
          <span>{unpacked ? 'Reset Packing' : 'Animate Unpacking: a, b, c = t'}</span>
        </button>

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setMutateError(true)}
        >
          <Lock size={14} />
          <span>Try t[0] = 99</span>
        </button>
      </div>

      {/* Locked Tuple Display */}
      <div
        style={{
          padding: 18,
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: '0.85rem', fontWeight: 700 }}>
          <Lock size={15} style={{ color: 'var(--amber)' }} />
          <span className="mono">t = (10, 20, 30)</span>
          <span className="badge badge-amber">Immutable</span>
        </div>

        <div className="tile-row">
          {TUPLE_DATA.map((val, idx) => (
            <div key={idx} className="char-tile" style={{ minWidth: 86 }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                t[{idx}]
              </div>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 800, margin: '4px 0' }}>
                {val}
              </div>
              <Lock size={12} style={{ color: 'var(--amber)' }} />
            </div>
          ))}
        </div>

        {unpacked && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              marginTop: 18,
              paddingTop: 14,
              borderTop: '1px dashed var(--border-strong)',
            }}
          >
            {(['a', 'b', 'c'] as const).map((varName, i) => (
              <div
                key={varName}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--teal-soft)',
                  border: '1px solid var(--teal)',
                }}
              >
                <span className="mono" style={{ fontWeight: 700 }}>
                  {varName} = {TUPLE_DATA[i]}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {mutateError && (
        <div
          style={{
            padding: 12,
            borderRadius: 'var(--radius-sm)',
            background: 'var(--rose-soft)',
            color: 'var(--rose)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.85rem',
          }}
        >
          <AlertCircle size={16} />
          <span className="mono">
            TypeError: &apos;tuple&apos; object does not support item assignment!
          </span>
        </div>
      )}

      <div
        className="mono"
        style={{
          padding: 12,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          fontSize: '0.83rem',
        }}
      >
        Gotcha: <strong>(5)</strong> is <span style={{ color: 'var(--rose)' }}>&lt;class &apos;int&apos;&gt;</span>, whereas{' '}
        <strong>(5,)</strong> with a trailing comma is <span style={{ color: 'var(--teal)' }}>&lt;class &apos;tuple&apos;&gt;</span>.
      </div>
    </div>
  );
}
