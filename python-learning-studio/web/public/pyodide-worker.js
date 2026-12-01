/* Dedicated Pyodide Web Worker for Python Learning Studio */
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');

let pyodideReadyPromise = null;

async function ensurePyodide() {
  if (!pyodideReadyPromise) {
    self.postMessage({ type: 'status', status: 'loading', message: 'Loading Python 3.12 WebAssembly runtime...' });
    pyodideReadyPromise = loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    }).then((pyodide) => {
      self.postMessage({ type: 'ready' });
      return pyodide;
    });
  }
  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const { type, id, code, inputLines } = event.data || {};

  if (type === 'init') {
    try {
      await ensurePyodide();
    } catch (err) {
      self.postMessage({
        type: 'init-error',
        error: err && err.message ? err.message : String(err),
      });
    }
    return;
  }

  if (type === 'run') {
    try {
      const pyodide = await ensurePyodide();
      const stdoutChunks = [];
      const stderrChunks = [];

      pyodide.setStdout({
        batched: (text) => {
          stdoutChunks.push(text);
        },
      });
      pyodide.setStderr({
        batched: (text) => {
          stderrChunks.push(text);
        },
      });

      const queue = Array.isArray(inputLines) ? [...inputLines] : [];
      pyodide.globals.set('__pls_input_queue__', pyodide.toPy(queue));
      pyodide.globals.set('__pls_stdout_chunks__', pyodide.toPy(stdoutChunks));

      await pyodide.runPythonAsync(`
import builtins

def __pls_custom_input(prompt=""):
    if prompt:
        print(prompt, end="", flush=True)
    if len(__pls_input_queue__) == 0:
        raise EOFError("No more input() lines provided. Add lines in the Sample input() box before running.")
    val = __pls_input_queue__.pop(0)
    print(val)
    return str(val)

builtins.input = __pls_custom_input
`);

      await pyodide.runPythonAsync(code);

      self.postMessage({
        type: 'result',
        id,
        stdout: stdoutChunks.join('\n'),
        stderr: stderrChunks.join('\n'),
        error: null,
      });
    } catch (err) {
      self.postMessage({
        type: 'result',
        id,
        stdout: '',
        stderr: '',
        error: err && err.message ? err.message : String(err),
      });
    }
  }
};
