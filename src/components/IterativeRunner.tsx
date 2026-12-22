import { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface IterativeRunnerProps {
  problemId: string;
}

interface TraceRow {
  step: string;
  state: string;
  note: string;
}

interface RunResult {
  output: string;
  summary: string;
  error?: string;
  rows: TraceRow[];
  highlightIndex?: number;
  parsedArray?: number[];
}

function parseIntArray(raw: string): number[] | null {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  const parts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
  const nums: number[] = [];
  for (const part of parts) {
    const val = Number(part);
    if (!Number.isInteger(val)) return null;
    nums.push(val);
  }
  return nums;
}

export function IterativeRunner({ problemId }: IterativeRunnerProps) {
  const [nInput, setNInput] = useState(
    problemId === 'iter-sum' ? '6' : problemId === 'iter-fact' ? '5' : '7'
  );
  const [arrInput, setArrInput] = useState(
    problemId === 'iter-binary' ? '3, 8, 12, 19, 25, 34, 47, 56, 68' : '14, 7, 23, 9, 42, 7, 18'
  );
  const [keyInput, setKeyInput] = useState(problemId === 'iter-binary' ? '34' : '23');
  const [runToken, setRunToken] = useState(0);

  const handleReset = () => {
    setNInput(problemId === 'iter-sum' ? '6' : problemId === 'iter-fact' ? '5' : '7');
    setArrInput(
      problemId === 'iter-binary' ? '3, 8, 12, 19, 25, 34, 47, 56, 68' : '14, 7, 23, 9, 42, 7, 18'
    );
    setKeyInput(problemId === 'iter-binary' ? '34' : '23');
    setRunToken((t) => t + 1);
  };

  const result: RunResult = useMemo(() => {
    void runToken;

    if (problemId === 'iter-sum') {
      const n = Number(nInput);
      if (!Number.isInteger(n) || n < 0 || n > 200) {
        return {
          output: '',
          summary: '',
          error: 'Enter an integer n between 0 and 200.',
          rows: [],
        };
      }
      let sum = 0;
      const rows: TraceRow[] = [{ step: 'Init', state: 'sum = 0', note: 'Before loop starts' }];
      for (let i = 1; i <= n; i++) {
        sum += i;
        if (i <= 20 || i === n) {
          rows.push({
            step: `i = ${i}`,
            state: `sum = ${sum}`,
            note: `Added ${i} → ${sum}`,
          });
        } else if (i === 21) {
          rows.push({ step: '…', state: '…', note: `Skipping intermediate steps up to i = ${n}` });
        }
      }
      return {
        output: `Sum = ${sum}`,
        summary: `${n} loop iteration${n === 1 ? '' : 's'} · Formula check: ${n}(${n}+1)/2 = ${(n * (n + 1)) / 2}`,
        rows,
      };
    }

    if (problemId === 'iter-fact') {
      const n = Number(nInput);
      if (!Number.isInteger(n) || n < 0 || n > 20) {
        return {
          output: '',
          summary: '',
          error: 'Enter an integer n between 0 and 20 (signed 64-bit limit).',
          rows: [],
        };
      }
      let fact = 1n;
      const rows: TraceRow[] = [{ step: 'Init', state: 'fact = 1', note: n <= 1 ? 'Base value returned directly' : 'Starting accumulator' }];
      for (let i = 2; i <= n; i++) {
        const prev = fact;
        fact *= BigInt(i);
        rows.push({
          step: `i = ${i}`,
          state: `fact = ${fact.toString()}`,
          note: `${prev.toString()} × ${i}`,
        });
      }
      return {
        output: `${n}! = ${fact.toString()}`,
        summary: `${Math.max(0, n - 1)} multiplication${n - 1 === 1 ? '' : 's'} · Auxiliary space O(1)`,
        rows,
      };
    }

    if (problemId === 'iter-fib') {
      const n = Number(nInput);
      if (!Number.isInteger(n) || n < 0 || n > 50) {
        return {
          output: '',
          summary: '',
          error: 'Enter an integer n between 0 and 50.',
          rows: [],
        };
      }
      if (n === 0) {
        return {
          output: 'F(0) = 0',
          summary: 'Base case returned immediately',
          rows: [{ step: 'Base', state: 'n = 0 → 0', note: '0 loop iterations' }],
        };
      }
      if (n === 1) {
        return {
          output: 'F(1) = 1',
          summary: 'Base case returned immediately',
          rows: [{ step: 'Base', state: 'n = 1 → 1', note: '0 loop iterations' }],
        };
      }
      let prev = 0n;
      let curr = 1n;
      const rows: TraceRow[] = [{ step: 'Init', state: 'prev = 0, curr = 1', note: 'F(0)=0, F(1)=1' }];
      for (let i = 2; i <= n; i++) {
        const next = prev + curr;
        prev = curr;
        curr = next;
        if (i <= 20 || i === n) {
          rows.push({
            step: `i = ${i}`,
            state: `prev = ${prev.toString()}, curr = ${curr.toString()}`,
            note: `F(${i}) = ${curr.toString()}`,
          });
        } else if (i === 21) {
          rows.push({ step: '…', state: '…', note: `Skipping intermediate terms up to i = ${n}` });
        }
      }
      return {
        output: `F(${n}) = ${curr.toString()}`,
        summary: `${n - 1} iteration${n - 1 === 1 ? '' : 's'} · Space O(1)`,
        rows,
      };
    }

    if (problemId === 'iter-linear') {
      const arr = parseIntArray(arrInput);
      const key = Number(keyInput);
      if (!arr) {
        return {
          output: '',
          summary: '',
          error: 'Array must contain comma-separated integers (e.g., 14, 7, 23).',
          rows: [],
        };
      }
      if (!Number.isInteger(key)) {
        return {
          output: '',
          summary: '',
          error: 'Search key must be an integer.',
          rows: [],
        };
      }
      const rows: TraceRow[] = [];
      let found = -1;
      for (let i = 0; i < arr.length; i++) {
        const matched = arr[i] === key;
        rows.push({
          step: `i = ${i}`,
          state: `arr[${i}] = ${arr[i]}`,
          note: matched ? `Match found (equals ${key}) → return ${i}` : `${arr[i]} ≠ ${key}, continue`,
        });
        if (matched) {
          found = i;
          break;
        }
      }
      if (arr.length === 0) {
        rows.push({ step: 'Empty', state: 'n = 0', note: 'Loop skipped → return -1' });
      }
      return {
        output: found !== -1 ? `Found at index ${found}` : 'Not found (-1)',
        summary: `${found !== -1 ? found + 1 : arr.length} comparison${(found !== -1 ? found + 1 : arr.length) === 1 ? '' : 's'}`,
        rows,
        highlightIndex: found,
        parsedArray: arr,
      };
    }

    // iter-binary
    const arr = parseIntArray(arrInput);
    const key = Number(keyInput);
    if (!arr) {
      return {
        output: '',
        summary: '',
        error: 'Array must contain comma-separated integers.',
        rows: [],
      };
    }
    if (!Number.isInteger(key)) {
      return {
        output: '',
        summary: '',
        error: 'Search key must be an integer.',
        rows: [],
      };
    }
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] < arr[i - 1]) {
        return {
          output: '',
          summary: '',
          error: `Binary Search requires a sorted ascending array (${arr[i - 1]} > ${arr[i]} at index ${i}).`,
          rows: [],
        };
      }
    }
    let low = 0;
    let high = arr.length - 1;
    let found = -1;
    let comparisons = 0;
    const rows: TraceRow[] = [];
    while (low <= high) {
      const mid = low + Math.floor((high - low) / 2);
      comparisons++;
      if (arr[mid] === key) {
        rows.push({
          step: `Pass ${comparisons}`,
          state: `low=${low}, mid=${mid}, high=${high}`,
          note: `arr[${mid}] = ${arr[mid]} == ${key} → return ${mid}`,
        });
        found = mid;
        break;
      } else if (key < arr[mid]) {
        rows.push({
          step: `Pass ${comparisons}`,
          state: `low=${low}, mid=${mid}, high=${high}`,
          note: `${key} < ${arr[mid]} → search left (high = ${mid - 1})`,
        });
        high = mid - 1;
      } else {
        rows.push({
          step: `Pass ${comparisons}`,
          state: `low=${low}, mid=${mid}, high=${high}`,
          note: `${key} > ${arr[mid]} → search right (low = ${mid + 1})`,
        });
        low = mid + 1;
      }
    }
    if (found === -1) {
      rows.push({
        step: 'End',
        state: `low=${low} > high=${high}`,
        note: 'Interval exhausted → return -1',
      });
    }
    return {
      output: found !== -1 ? `Found at index ${found}` : 'Not found (-1)',
      summary: `${comparisons} comparison${comparisons === 1 ? '' : 's'} on ${arr.length} elements`,
      rows,
      highlightIndex: found,
      parsedArray: arr,
    };
  }, [problemId, nInput, arrInput, keyInput, runToken]);

  const isSearch = problemId === 'iter-linear' || problemId === 'iter-binary';

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Interactive Trace Runner</h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Change inputs to execute the iterative logic and inspect each step.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="flex flex-wrap items-end gap-3 mb-4">
        {!isSearch ? (
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-700">
            <span>Input n</span>
            <input
              type="number"
              value={nInput}
              onChange={(e) => setNInput(e.target.value)}
              className="w-32 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </label>
        ) : (
          <>
            <label className="flex flex-1 min-w-[200px] flex-col gap-1.5 text-xs font-medium text-slate-700">
              <span>{problemId === 'iter-binary' ? 'Sorted array (comma-separated)' : 'Array elements (comma-separated)'}</span>
              <input
                type="text"
                value={arrInput}
                onChange={(e) => setArrInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-700">
              <span>Target key</span>
              <input
                type="number"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </label>
          </>
        )}

        <button
          type="button"
          onClick={() => setRunToken((t) => t + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Run Trace</span>
        </button>
      </div>

      {result.error ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
          Warning: {result.error}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
            <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
              Output: {result.output}
            </span>
            <span className="text-xs text-slate-500">{result.summary}</span>
          </div>

          {isSearch && result.parsedArray && result.parsedArray.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {result.parsedArray.map((val, idx) => {
                const isMatch = idx === result.highlightIndex;
                return (
                  <div
                    key={`${idx}-${val}`}
                    className={`flex min-w-[46px] flex-col items-center rounded-lg border px-2.5 py-1.5 font-mono tabular-nums transition-colors ${
                      isMatch
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    <span className="text-sm font-semibold">{val}</span>
                    <span className={`text-[10px] ${isMatch ? 'text-emerald-700 font-semibold' : 'text-slate-400'}`}>
                      [{idx}]{isMatch ? ' ✓' : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-3 py-2 font-medium w-24">Step</th>
                  <th className="px-3 py-2 font-medium w-52">Variable State</th>
                  <th className="px-3 py-2 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {result.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    <td className="px-3 py-1.5 text-slate-500 whitespace-nowrap">{row.step}</td>
                    <td className="px-3 py-1.5 text-slate-900">{row.state}</td>
                    <td className="px-3 py-1.5 font-sans text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
