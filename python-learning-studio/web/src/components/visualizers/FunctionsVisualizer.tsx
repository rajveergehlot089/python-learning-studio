import { useState } from 'react';
import { motion } from 'framer-motion';

type ArgMode = 'positional' | 'default' | 'keyword' | 'args' | 'kwargs';

export function FunctionsVisualizer() {
  const [mode, setMode] = useState<ArgMode>('positional');
  const [nameInput, setNameInput] = useState('Adnan');
  const [gmailInput, setGmailInput] = useState('adnan@gmail.com');
  const [numsInput, setNumsInput] = useState('1, 2, 3, 4, 5');

  const parsedNums = numsInput
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n));

  const mapped = parsedNums.map((n) => n * 2);
  const filtered = parsedNums.filter((n) => n % 2 === 0);

  const modeDetails: Record<ArgMode, { call: string; received: string; note: string }> = {
    positional: {
      call: `user_details("${nameInput}", "${gmailInput}")`,
      received: `name = "${nameInput}", gmail = "${gmailInput}"`,
      note: 'Values are matched strictly by position (1st -> name, 2nd -> gmail).',
    },
    default: {
      call: `user_details("${nameInput}")`,
      received: `name = "${nameInput}", gmail = "Not found"`,
      note: 'When the 2nd argument is omitted, Python uses the default parameter value.',
    },
    keyword: {
      call: `user_details(gmail="${gmailInput}", name="${nameInput}")`,
      received: `name = "${nameInput}", gmail = "${gmailInput}"`,
      note: 'Keyword arguments match by parameter name, so order does not matter.',
    },
    args: {
      call: `collect("${nameInput}", 20, "Jaipur")`,
      received: `args = ('${nameInput}', 20, 'Jaipur')  # tuple`,
      note: '*args packs any number of positional arguments into a tuple.',
    },
    kwargs: {
      call: `profile(name="${nameInput}", gmail="${gmailInput}")`,
      received: `kwargs = {'name': '${nameInput}', 'gmail': '${gmailInput}'}  # dict`,
      note: '**kwargs packs key=value arguments into a dictionary.',
    },
  };

  const active = modeDetails[mode];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.92rem' }}>
          Part 1 — 5 Function Argument Types (Class 28-Nov-2026)
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {(
            [
              ['positional', '1. Positional'],
              ['default', '2. Default'],
              ['keyword', '3. Keyword'],
              ['args', '4. *args (Tuple)'],
              ['kwargs', '5. **kwargs (Dict)'],
            ] as [ArgMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`btn btn-sm ${mode === id ? 'btn-primary' : ''}`}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <input
            type="text"
            className="input"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="name"
            aria-label="Function name argument"
            style={{ maxWidth: 180 }}
          />
          <input
            type="text"
            className="input"
            value={gmailInput}
            onChange={(e) => setGmailInput(e.target.value)}
            placeholder="gmail"
            aria-label="Function gmail argument"
            style={{ maxWidth: 240 }}
          />
        </div>

        <motion.div
          key={mode + nameInput + gmailInput}
          initial={{ opacity: 0.7, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="code-block"
          style={{ padding: 14 }}
        >
          <div style={{ color: 'var(--accent)' }}>Call: {active.call}</div>
          <div style={{ color: 'var(--success)', marginTop: 6 }}>Received: {active.received}</div>
          <div className="muted-text" style={{ marginTop: 6, fontSize: '0.84rem' }}>
            {active.note}
          </div>
        </motion.div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.92rem' }}>
          Part 2 — Functional Pipeline: lambda, map() &amp; filter()
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <label className="muted-text" style={{ fontSize: '0.86rem' }}>
            Numbers:
          </label>
          <input
            type="text"
            className="input"
            value={numsInput}
            onChange={(e) => setNumsInput(e.target.value)}
            aria-label="Input numbers for map and filter"
            style={{ maxWidth: 260 }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          <div className="card card-pad" style={{ padding: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
              list(map(lambda n: n * 2, nums))
            </div>
            <div style={{ fontFamily: 'monospace', marginTop: 6 }}>
              [{mapped.join(', ')}]
            </div>
          </div>
          <div className="card card-pad" style={{ padding: 12 }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--success)' }}>
              list(filter(lambda n: n % 2 == 0, nums))
            </div>
            <div style={{ fontFamily: 'monospace', marginTop: 6 }}>
              [{filtered.join(', ')}]
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
