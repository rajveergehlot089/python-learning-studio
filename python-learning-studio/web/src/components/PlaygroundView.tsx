import { useEffect, useRef, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Eraser,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { PLAYGROUND_EXAMPLES } from '../data/courseData';
import type { ThemeMode } from '../hooks/useTheme';

interface PlaygroundViewProps {
  theme: ThemeMode;
  initialExampleId?: string;
  externalCode?: string | null;
  onClearExternalCode?: () => void;
}

type WorkerStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error';

export function PlaygroundView({
  theme,
  initialExampleId,
  externalCode,
  onClearExternalCode,
}: PlaygroundViewProps) {
  const defaultEx =
    PLAYGROUND_EXAMPLES.find((e) => e.id === initialExampleId) ?? PLAYGROUND_EXAMPLES[1];

  const [selectedId, setSelectedId] = useState(defaultEx.id);
  const [code, setCode] = useState(externalCode ?? defaultEx.code);
  const [inputText, setInputText] = useState(defaultEx.sampleInput ?? '');
  const [stdout, setStdout] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [workerStatus, setWorkerStatus] = useState<WorkerStatus>('loading');
  const [copied, setCopied] = useState(false);

  const workerRef = useRef<Worker | null>(null);
  const runCounterRef = useRef(0);

  // Sync external example selection or code injection
  useEffect(() => {
    if (externalCode) {
      setCode(externalCode);
      setStdout('');
      setErrorMsg(null);
      onClearExternalCode?.();
    }
  }, [externalCode, onClearExternalCode]);

  useEffect(() => {
    if (initialExampleId) {
      const found = PLAYGROUND_EXAMPLES.find((e) => e.id === initialExampleId);
      if (found) {
        setSelectedId(found.id);
        setCode(found.code);
        setInputText(found.sampleInput ?? '');
        setStdout('');
        setErrorMsg(null);
      }
    }
  }, [initialExampleId]);

  // Initialize Pyodide Web Worker
  useEffect(() => {
    const worker = new Worker('/pyodide-worker.js');
    workerRef.current = worker;

    worker.onmessage = (event) => {
      const msg = event.data || {};
      if (msg.type === 'status' && msg.status === 'loading') {
        setWorkerStatus('loading');
      } else if (msg.type === 'ready') {
        setWorkerStatus('ready');
      } else if (msg.type === 'init-error') {
        setWorkerStatus('error');
        setErrorMsg(`Failed to initialize Pyodide runtime: ${msg.error}`);
      } else if (msg.type === 'result') {
        setWorkerStatus('ready');
        if (msg.error) {
          setErrorMsg(msg.error);
          setStdout(msg.stdout || '');
        } else {
          setErrorMsg(null);
          const combined = [msg.stdout, msg.stderr].filter(Boolean).join('\n');
          setStdout(combined || '(Program finished with no output)');
        }
      }
    };

    worker.onerror = (err) => {
      setWorkerStatus('error');
      setErrorMsg(err.message || 'Web Worker error');
    };

    worker.postMessage({ type: 'init' });

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const currentExample =
    PLAYGROUND_EXAMPLES.find((e) => e.id === selectedId) ?? PLAYGROUND_EXAMPLES[0];

  const handleSelectExample = (id: string) => {
    const ex = PLAYGROUND_EXAMPLES.find((item) => item.id === id);
    if (!ex) return;
    setSelectedId(ex.id);
    setCode(ex.code);
    setInputText(ex.sampleInput ?? '');
    setStdout('');
    setErrorMsg(null);
  };

  const handleRun = () => {
    if (!workerRef.current) return;
    setWorkerStatus('running');
    setStdout('');
    setErrorMsg(null);
    const id = ++runCounterRef.current;
    const inputLines = inputText.length > 0 ? inputText.split(/\r?\n/) : [];
    workerRef.current.postMessage({
      type: 'run',
      id,
      code,
      inputLines,
    });
  };

  const handleReset = () => {
    setCode(currentExample.code);
    setInputText(currentExample.sampleInput ?? '');
    setStdout('');
    setErrorMsg(null);
  };

  const handleClear = () => {
    setStdout('');
    setErrorMsg(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
    >
      {/* Header & Example Selector */}
      <div className="card card-pad" style={{ padding: '18px 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <h1 className="section-title" style={{ margin: 0, fontSize: '1.35rem' }}>
                Interactive Python 3 Playground
              </h1>
              <span
                className={`badge ${
                  workerStatus === 'ready'
                    ? 'badge-teal'
                    : workerStatus === 'error'
                      ? 'badge-rose'
                      : 'badge-amber'
                }`}
              >
                {workerStatus === 'loading' && 'Loading Pyodide WASM...'}
                {workerStatus === 'ready' && 'Pyodide Worker Ready'}
                {workerStatus === 'running' && 'Running Python...'}
                {workerStatus === 'error' && 'Runtime Notice'}
              </span>
            </div>
            <p className="muted-text" style={{ margin: 0, fontSize: '0.85rem' }}>
              Runs real Python 3 inside a dedicated WebAssembly Web Worker — UI never freezes.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <label htmlFor="example-select" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              15 Verified Examples:
            </label>
            <select
              id="example-select"
              value={selectedId}
              onChange={(e) => handleSelectExample(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
                fontWeight: 600,
                maxWidth: 320,
              }}
            >
              {PLAYGROUND_EXAMPLES.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.title} ({ex.classRef})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Editor + Output Console */}
      <div className="playground-grid">
        {/* Left: CodeMirror Editor */}
        <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              padding: '10px 14px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-subtle)',
            }}
          >
            <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
              main.py
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button type="button" className="btn btn-sm" onClick={handleReset}>
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={handleRun}
                disabled={workerStatus === 'running'}
              >
                {workerStatus === 'running' ? (
                  <Loader2 size={14} className="spin" />
                ) : (
                  <Play size={14} />
                )}
                <span>{workerStatus === 'running' ? 'Running...' : 'Run Python'}</span>
              </button>
            </div>
          </div>

          <div style={{ flex: 1, minHeight: 360 }}>
            <CodeMirror
              value={code}
              height="380px"
              theme={theme === 'dark' ? oneDark : 'light'}
              extensions={[python()]}
              onChange={(val) => setCode(val)}
            />
          </div>
        </div>

        {/* Right: Sample input() box & Output Console */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card card-pad" style={{ padding: 16 }}>
            <label
              htmlFor="sample-input-box"
              style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}
            >
              Sample <code className="mono">input()</code> Lines (one per line)
            </label>
            <p className="muted-text" style={{ margin: '0 0 8px', fontSize: '0.78rem' }}>
              Each call to Python&apos;s <code className="mono">input()</code> consumes the next
              line from this queue.
            </p>
            <textarea
              id="sample-input-box"
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={'Example:\nrock\npaper\nscissor'}
              className="mono"
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.82rem',
                resize: 'vertical',
              }}
            />
          </div>

          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div
              style={{
                padding: '10px 14px',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'var(--bg-subtle)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', fontWeight: 700 }}>
                <Terminal size={15} style={{ color: 'var(--teal)' }} />
                <span>Output Console</span>
              </div>
              <button type="button" className="btn btn-sm" onClick={handleClear}>
                <Eraser size={14} />
                <span>Clear</span>
              </button>
            </div>

            <div
              style={{
                padding: 16,
                flex: 1,
                minHeight: 200,
                background: 'var(--bg-code)',
                color: 'var(--text-code)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                overflowY: 'auto',
              }}
            >
              {errorMsg ? (
                <pre style={{ margin: 0, color: '#fb7185', whiteSpace: 'pre-wrap' }}>
                  {errorMsg}
                </pre>
              ) : stdout ? (
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{stdout}</pre>
              ) : (
                <span style={{ color: '#64748b' }}>
                  Click &quot;Run Python&quot; to execute your code in Pyodide WebAssembly...
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
