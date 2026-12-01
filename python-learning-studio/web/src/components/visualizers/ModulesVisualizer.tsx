import { useState } from 'react';
import { Calculator, Clock, Dices } from 'lucide-react';

export function ModulesVisualizer() {
  const [mathNum, setMathNum] = useState(4.3);
  const [factN, setFactN] = useState(5);
  const [dateInput, setDateInput] = useState('23-03-2026');
  const [randInt, setRandInt] = useState<number>(() => Math.floor(Math.random() * 100) + 1);
  const [randChoice, setRandChoice] = useState<string>('rock');

  const factorial = (n: number) => {
    const clamped = Math.max(0, Math.min(10, Math.floor(n)));
    let res = 1;
    for (let i = 2; i <= clamped; i++) res *= i;
    return res;
  };

  const isValidDate = /^\d{2}-\d{2}-\d{4}$/.test(dateInput.trim());

  const rollRandom = () => {
    setRandInt(Math.floor(Math.random() * 100) + 1);
    const opts = ['rock', 'paper', 'scissor'];
    setRandChoice(opts[Math.floor(Math.random() * opts.length)]);
  };

  return (
    <div className="grid-3">
      {/* math module */}
      <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Calculator size={16} style={{ color: 'var(--accent)' }} />
          <strong className="mono">import math</strong>
        </div>
        <label htmlFor="math-val" style={{ display: 'block', fontSize: '0.78rem', marginBottom: 4 }}>
          Decimal value:
        </label>
        <input
          id="math-val"
          type="number"
          step="0.1"
          value={mathNum}
          onChange={(e) => setMathNum(Number(e.target.value) || 0)}
          className="mono"
          style={{ width: '100%', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)', marginBottom: 10 }}
        />
        <div className="mono" style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span>math.ceil({mathNum}) → <strong>{Math.ceil(mathNum)}</strong></span>
          <span>math.floor({mathNum}) → <strong>{Math.floor(mathNum)}</strong></span>
          <span>math.fabs(-{Math.abs(mathNum)}) → <strong>{Math.abs(mathNum)}</strong></span>
        </div>
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
          <label htmlFor="fact-n" style={{ fontSize: '0.78rem' }}>factorial(n): </label>
          <input
            id="fact-n"
            type="number"
            min={0}
            max={10}
            value={factN}
            onChange={(e) => setFactN(Number(e.target.value) || 0)}
            className="mono"
            style={{ width: 55, padding: '3px 6px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          />
          <span className="mono" style={{ fontSize: '0.8rem', marginLeft: 8 }}>
            → <strong>{factorial(factN)}</strong>
          </span>
        </div>
      </div>

      {/* time module */}
      <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Clock size={16} style={{ color: 'var(--teal)' }} />
          <strong className="mono">import time</strong>
        </div>
        <div className="mono" style={{ fontSize: '0.78rem', marginBottom: 10 }}>
          <div>time.ctime():</div>
          <div style={{ color: 'var(--teal)', fontWeight: 600 }}>{new Date().toDateString()}</div>
        </div>
        <label htmlFor="strptime-in" style={{ display: 'block', fontSize: '0.78rem', marginBottom: 4 }}>
          time.strptime(s, &apos;%d-%m-%Y&apos;):
        </label>
        <input
          id="strptime-in"
          type="text"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          className="mono"
          style={{ width: '100%', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)', marginBottom: 8 }}
        />
        <span className={`badge ${isValidDate ? 'badge-teal' : 'badge-rose'}`}>
          {isValidDate ? 'Valid %d-%m-%Y format' : 'ValueError: format mismatch'}
        </span>
      </div>

      {/* random module */}
      <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Dices size={16} style={{ color: 'var(--amber)' }} />
          <strong className="mono">import random</strong>
        </div>
        <button type="button" className="btn btn-sm btn-primary" onClick={rollRandom} style={{ marginBottom: 12 }}>
          Generate Random Values
        </button>
        <div className="mono" style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span>randint(1, 100): <strong>{randInt}</strong></span>
          <span>choice([&apos;rock&apos;,&apos;paper&apos;,&apos;scissor&apos;]): <strong>&apos;{randChoice}&apos;</strong></span>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            Note: randint(1, 100) includes BOTH 1 and 100!
          </span>
        </div>
      </div>
    </div>
  );
}
