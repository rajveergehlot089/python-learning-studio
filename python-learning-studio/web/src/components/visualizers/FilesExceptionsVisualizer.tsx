import { useState } from 'react';
import { motion } from 'framer-motion';

export function FilesExceptionsVisualizer() {
  const [rawInput, setRawInput] = useState('5');
  const [fileLines, setFileLines] = useState<string[]>(['Welcome to the class']);
  const [newLine, setNewLine] = useState('Python File Handling');
  const [fileExists, setFileExists] = useState(true);
  const [lastOp, setLastOp] = useState<string>('Ready');

  // Simulate try / except int(rawInput) and 10 / num
  const getTryExceptResult = () => {
    const trimmed = rawInput.trim();
    if (!/^-?\d+$/.test(trimmed)) {
      return {
        status: 'error' as const,
        handler: 'except ValueError:',
        message: `Invalid literal '${rawInput}' — cannot convert to int().`,
      };
    }
    const num = Number(trimmed);
    if (num === 0) {
      return {
        status: 'error' as const,
        handler: 'except ZeroDivisionError:',
        message: 'Cannot divide 10 by 0!',
      };
    }
    return {
      status: 'ok' as const,
      handler: 'try block succeeded',
      message: `10 / ${num} = ${(10 / num).toFixed(2)}`,
    };
  };

  const sim = getTryExceptResult();

  const handleWrite = () => {
    setFileExists(true);
    setFileLines([newLine || 'Hello']);
    setLastOp(`open("data.txt", "w") -> Created/overwrote file with "${newLine || 'Hello'}"`);
  };

  const handleAppend = () => {
    setFileExists(true);
    setFileLines((prev) => [...prev, newLine || 'Appended line']);
    setLastOp(`open("data.txt", "a") -> Appended "${newLine || 'Appended line'}" to end`);
  };

  const handleDelete = () => {
    setFileExists(false);
    setFileLines([]);
    setLastOp('Simulated missing file -> open("data.txt", "r") will raise FileNotFoundError');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.92rem' }}>
          Part 1 — Exception Handling Simulator (try / except)
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 10 }}>
          <input
            type="text"
            className="input"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            aria-label="Test input for try except"
            style={{ maxWidth: 160 }}
          />
          <button type="button" className="btn btn-sm" onClick={() => setRawInput('5')}>
            Valid ("5")
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setRawInput('0')}>
            Zero ("0")
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setRawInput('abc')}>
            Text ("abc")
          </button>
        </div>

        <motion.div
          key={rawInput}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          className="code-block"
          style={{
            padding: 12,
            borderColor: sim.status === 'ok' ? 'var(--success)' : 'var(--danger, #f43f5e)',
          }}
        >
          <div style={{ fontWeight: 700, color: sim.status === 'ok' ? 'var(--success)' : '#f43f5e' }}>
            {sim.handler}
          </div>
          <div style={{ marginTop: 4 }}>{sim.message}</div>
        </motion.div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.92rem' }}>
          Part 2 — File Modes Explorer ('w', 'a', 'r')
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
          <input
            type="text"
            className="input"
            value={newLine}
            onChange={(e) => setNewLine(e.target.value)}
            placeholder="Line to write or append"
            aria-label="Line to write or append"
            style={{ maxWidth: 240 }}
          />
          <button type="button" className="btn btn-sm btn-primary" onClick={handleWrite}>
            Write ('w')
          </button>
          <button type="button" className="btn btn-sm" onClick={handleAppend}>
            Append ('a')
          </button>
          <button type="button" className="btn btn-sm" onClick={handleDelete}>
            Delete File (Test 'r')
          </button>
        </div>

        <div className="muted-text" style={{ fontSize: '0.84rem', marginBottom: 8 }}>
          {lastOp}
        </div>

        <div className="code-block" style={{ padding: 12 }}>
          {!fileExists ? (
            <div style={{ color: '#f43f5e' }}>
              FileNotFoundError: data.txt does not exist (caught safely with try/except!)
            </div>
          ) : (
            fileLines.map((line, i) => (
              <div key={`${i}-${line}`}>
                <span className="muted-text">{i + 1}: </span>
                {line}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
