import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Plus, Search, Trash2 } from 'lucide-react';

interface DictEntry {
  key: string;
  value: string;
}

const INITIAL_DICT: DictEntry[] = [
  { key: 'name', value: 'Rahul' },
  { key: 'phone', value: '9876543210' },
  { key: 'city', value: 'Jaipur' },
];

export function DictionariesVisualizer() {
  const [entries, setEntries] = useState<DictEntry[]>(INITIAL_DICT);
  const [newKey, setNewKey] = useState('course');
  const [newVal, setNewVal] = useState('Python');
  const [lookupKey, setLookupKey] = useState('name');
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);
  const [note, setNote] = useState('Dictionaries store key-value pairs inside {...}.');
  const [popError, setPopError] = useState(false);

  const handleSet = () => {
    const k = newKey.trim();
    if (!k) return;
    setPopError(false);
    setEntries((prev) => {
      const exists = prev.some((e) => e.key === k);
      if (exists) {
        setNote(`Updated existing key: data["${k}"] = "${newVal}"`);
        return prev.map((e) => (e.key === k ? { ...e, value: newVal } : e));
      }
      setNote(`Added new key: data["${k}"] = "${newVal}"`);
      return [...prev, { key: k, value: newVal }];
    });
    setHighlightedKey(k);
  };

  const handleLookup = () => {
    setPopError(false);
    const found = entries.find((e) => e.key === lookupKey.trim());
    if (found) {
      setHighlightedKey(found.key);
      setNote(`Lookup data["${found.key}"] → "${found.value}"`);
    } else {
      setHighlightedKey(null);
      setNote(`KeyError: "${lookupKey}" not found in dictionary!`);
    }
  };

  const handlePop = (key: string) => {
    setPopError(false);
    const target = entries.find((e) => e.key === key);
    setEntries((prev) => prev.filter((e) => e.key !== key));
    setNote(`data.pop("${key}") removed and returned "${target?.value ?? ''}".`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <input
          type="text"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder="key"
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 120,
          }}
        />
        <input
          type="text"
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          placeholder="value"
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 140,
          }}
        />
        <button type="button" className="btn btn-sm btn-primary" onClick={handleSet}>
          <Plus size={14} /> Set data[key] = val
        </button>

        <input
          type="text"
          value={lookupKey}
          onChange={(e) => setLookupKey(e.target.value)}
          placeholder="lookup key"
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            width: 120,
          }}
        />
        <button type="button" className="btn btn-sm" onClick={handleLookup}>
          <Search size={14} /> Lookup
        </button>
        <button type="button" className="btn btn-sm" onClick={() => setPopError(true)}>
          Try data.pop() (no key)
        </button>
      </div>

      {/* Locker Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 12 }}>
        <AnimatePresence>
          {entries.map((entry) => {
            const isHL = highlightedKey === entry.key;
            return (
              <motion.div
                key={entry.key}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                style={{
                  padding: 14,
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isHL ? 'var(--accent)' : 'var(--border-strong)'}`,
                  background: isHL ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}>
                    &quot;{entry.key}&quot;
                  </div>
                  <div className="mono" style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: 3 }}>
                    &quot;{entry.value}&quot;
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handlePop(entry.key)}
                  title={`data.pop("${entry.key}")`}
                  aria-label={`Pop key ${entry.key}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--rose)',
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mono" style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', fontSize: '0.84rem' }}>
        {note}
      </div>

      {popError && (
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
            TypeError: pop expected at least 1 argument, got 0 — dict.pop(key) requires a key!
          </span>
        </div>
      )}
    </div>
  );
}
