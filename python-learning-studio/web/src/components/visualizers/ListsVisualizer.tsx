import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpDown, Filter, Plus, RotateCcw, Scissors, Trash2 } from 'lucide-react';

const INITIAL_LIST = [10, 20, 15, 20, 35, 8];

export function ListsVisualizer() {
  const [items, setItems] = useState<number[]>(INITIAL_LIST);
  const [inputVal, setInputVal] = useState('42');
  const [insertIdx, setInsertIdx] = useState('1');
  const [statusNote, setStatusNote] = useState('Lists are ordered and mutable.');
  const [splitResult, setSplitResult] = useState<{ even: number[]; odd: number[] } | null>(null);

  const parsedNum = Number(inputVal);

  const handleAppend = () => {
    if (Number.isNaN(parsedNum)) return;
    setItems((prev) => [...prev, parsedNum]);
    setStatusNote(`li.append(${parsedNum}) added ${parsedNum} to the end.`);
    setSplitResult(null);
  };

  const handleInsert = () => {
    if (Number.isNaN(parsedNum)) return;
    const idx = Math.max(0, Math.min(items.length, parseInt(insertIdx, 10) || 0));
    setItems((prev) => {
      const next = [...prev];
      next.splice(idx, 0, parsedNum);
      return next;
    });
    setStatusNote(`li.insert(${idx}, ${parsedNum}) shifted later elements right.`);
    setSplitResult(null);
  };

  const handleRemoveAt = (idx: number) => {
    const removed = items[idx];
    setItems((prev) => prev.filter((_, i) => i !== idx));
    setStatusNote(`li.pop(${idx}) removed ${removed}.`);
    setSplitResult(null);
  };

  const handleSort = () => {
    setItems((prev) => [...prev].sort((a, b) => a - b));
    setStatusNote('li.sort() sorted elements ascending in place.');
  };

  const handleDeduplicate = () => {
    const unique: number[] = [];
    for (const n of items) {
      if (!unique.includes(n)) unique.push(n);
    }
    setItems(unique);
    setStatusNote('Removed duplicates using "if n not in unique: unique.append(n)".');
  };

  const handleEvenOddSplit = () => {
    const even: number[] = [];
    const odd: number[] = [];
    for (const n of items) {
      if (n % 2 === 0) even.push(n);
      else odd.push(n);
    }
    setSplitResult({ even, odd });
    setStatusNote('Split list into even (v % 2 == 0) and odd numbers.');
  };

  const handleReset = () => {
    setItems(INITIAL_LIST);
    setSplitResult(null);
    setStatusNote('Reset list to initial state.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          aria-label="Value to append or insert"
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 85,
          }}
        />
        <button type="button" className="btn btn-sm btn-primary" onClick={handleAppend}>
          <Plus size={14} /> .append()
        </button>

        <input
          type="number"
          value={insertIdx}
          onChange={(e) => setInsertIdx(e.target.value)}
          aria-label="Insert index"
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 65,
          }}
        />
        <button type="button" className="btn btn-sm" onClick={handleInsert}>
          .insert(idx, val)
        </button>

        <button type="button" className="btn btn-sm" onClick={handleSort}>
          <ArrowUpDown size={14} /> .sort()
        </button>
        <button type="button" className="btn btn-sm" onClick={handleDeduplicate}>
          <Filter size={14} /> Remove Duplicates
        </button>
        <button type="button" className="btn btn-sm" onClick={handleEvenOddSplit}>
          <Scissors size={14} /> Even / Odd Split
        </button>
        <button type="button" className="btn btn-sm" onClick={handleReset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      {/* Animated Elements */}
      <div className="tile-row">
        <AnimatePresence>
          {items.map((val, idx) => (
            <motion.div
              key={`${idx}-${val}`}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="char-tile"
              style={{ minWidth: 74, position: 'relative' }}
            >
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 700 }}>
                idx {idx}
              </div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 800, margin: '6px 0' }}>
                {val}
              </div>
              <button
                type="button"
                onClick={() => handleRemoveAt(idx)}
                title={`pop(${idx})`}
                aria-label={`Remove element at index ${idx}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--rose)',
                  cursor: 'pointer',
                  padding: 2,
                }}
              >
                <Trash2 size={13} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div
        className="mono"
        style={{
          padding: 12,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-subtle)',
          fontSize: '0.85rem',
        }}
      >
        <div>li = [{items.join(', ')}]</div>
        <div style={{ color: 'var(--teal)', marginTop: 4 }}>{statusNote}</div>
      </div>

      {splitResult && (
        <div className="grid-2">
          <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--teal-soft)' }}>
            <strong style={{ fontSize: '0.84rem' }}>Even List:</strong>
            <div className="mono" style={{ marginTop: 4 }}>
              [{splitResult.even.join(', ')}]
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--amber-soft)' }}>
            <strong style={{ fontSize: '0.84rem' }}>Odd List:</strong>
            <div className="mono" style={{ marginTop: 4 }}>
              [{splitResult.odd.join(', ')}]
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
