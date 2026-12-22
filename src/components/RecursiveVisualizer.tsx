import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface RecursiveVisualizerProps {
  problemId: string;
}

interface TraceEvent {
  type: 'call' | 'return';
  depth: number;
  label: string;
  detail: string;
  stack: string[];
}

export function RecursiveVisualizer({ problemId }: RecursiveVisualizerProps) {
  const defaultN = problemId === 'rec-fib' ? 5 : 4;
  const [nVal, setNVal] = useState(defaultN);
  const [searchKey, setSearchKey] = useState(problemId === 'rec-binary' ? 34 : 9);
  const [stepIdx, setStepIdx] = useState(0);

  const sampleLinear = [14, 7, 23, 9, 42, 18];
  const sampleBinary = [3, 8, 12, 19, 25, 34, 47, 56, 68];

  const { events, finalResult, maxDepth, totalCalls } = useMemo(() => {
    const out: TraceEvent[] = [];
    const stack: string[] = [];
    let maxD = 0;
    let calls = 0;

    const pushCall = (label: string, detail: string) => {
      calls++;
      stack.push(label);
      if (stack.length > maxD) maxD = stack.length;
      out.push({ type: 'call', depth: stack.length - 1, label, detail, stack: [...stack] });
    };

    const popReturn = (label: string, detail: string) => {
      out.push({ type: 'return', depth: stack.length - 1, label, detail, stack: [...stack] });
      stack.pop();
    };

    let res = '';

    if (problemId === 'rec-sum') {
      const fn = (k: number): number => {
        pushCall(`sum(${k})`, k <= 0 ? 'Base case reached' : `Needs ${k} + sum(${k - 1})`);
        if (k <= 0) {
          popReturn(`sum(${k})`, 'Returns 0');
          return 0;
        }
        const sub = fn(k - 1);
        const val = k + sub;
        popReturn(`sum(${k})`, `Returns ${k} + ${sub} = ${val}`);
        return val;
      };
      res = String(fn(nVal));
    } else if (problemId === 'rec-fact') {
      const fn = (k: number): number => {
        pushCall(`fact(${k})`, k <= 1 ? 'Base case reached' : `Needs ${k} × fact(${k - 1})`);
        if (k <= 1) {
          popReturn(`fact(${k})`, 'Returns 1');
          return 1;
        }
        const sub = fn(k - 1);
        const val = k * sub;
        popReturn(`fact(${k})`, `Returns ${k} × ${sub} = ${val}`);
        return val;
      };
      res = String(fn(nVal));
    } else if (problemId === 'rec-fib') {
      const fn = (k: number): number => {
        pushCall(`fib(${k})`, k <= 1 ? 'Base case reached' : `Calls fib(${k - 1}) + fib(${k - 2})`);
        if (k === 0) {
          popReturn(`fib(0)`, 'Returns 0');
          return 0;
        }
        if (k === 1) {
          popReturn(`fib(1)`, 'Returns 1');
          return 1;
        }
        const a = fn(k - 1);
        const b = fn(k - 2);
        const val = a + b;
        popReturn(`fib(${k})`, `Returns ${a} + ${b} = ${val}`);
        return val;
      };
      res = String(fn(nVal));
    } else if (problemId === 'rec-linear') {
      const fn = (idx: number): number => {
        pushCall(
          `linearSearch(i=${idx})`,
          idx >= sampleLinear.length
            ? 'Reached end of array'
            : `Compare arr[${idx}]=${sampleLinear[idx]} with ${searchKey}`
        );
        if (idx >= sampleLinear.length) {
          popReturn(`linearSearch(i=${idx})`, 'Returns -1 (not found)');
          return -1;
        }
        if (sampleLinear[idx] === searchKey) {
          popReturn(`linearSearch(i=${idx})`, `Match! Returns ${idx}`);
          return idx;
        }
        const ans = fn(idx + 1);
        popReturn(`linearSearch(i=${idx})`, `Propagates ${ans}`);
        return ans;
      };
      res = String(fn(0));
    } else {
      const fn = (lo: number, hi: number): number => {
        if (lo > hi) {
          pushCall(`bSearch(${lo}, ${hi})`, 'low > high → Base case');
          popReturn(`bSearch(${lo}, ${hi})`, 'Returns -1 (not found)');
          return -1;
        }
        const mid = lo + Math.floor((hi - lo) / 2);
        pushCall(`bSearch(${lo}, ${hi})`, `mid=${mid}, arr[mid]=${sampleBinary[mid]}`);
        if (sampleBinary[mid] === searchKey) {
          popReturn(`bSearch(${lo}, ${hi})`, `Match! Returns ${mid}`);
          return mid;
        }
        const ans = searchKey < sampleBinary[mid] ? fn(lo, mid - 1) : fn(mid + 1, hi);
        popReturn(`bSearch(${lo}, ${hi})`, `Propagates ${ans}`);
        return ans;
      };
      res = String(fn(0, sampleBinary.length - 1));
    }

    return { events: out, finalResult: res, maxDepth: maxD, totalCalls: calls };
  }, [problemId, nVal, searchKey]);

  const safeIdx = Math.min(stepIdx, Math.max(0, events.length - 1));
  const current = events[safeIdx];
  const isSearch = problemId === 'rec-linear' || problemId === 'rec-binary';
  const maxN = problemId === 'rec-fib' ? 6 : 8;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Call-Stack Visualizer</h4>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {totalCalls} total calls · Max stack depth {maxDepth} · Final result: {finalResult}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isSearch ? (
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <span>n = {nVal}</span>
              <input
                type="range"
                min={0}
                max={maxN}
                value={nVal}
                onChange={(e) => {
                  setNVal(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="w-24 accent-blue-700 cursor-pointer"
              />
            </label>
          ) : (
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <span>Key</span>
              <select
                value={searchKey}
                onChange={(e) => {
                  setSearchKey(Number(e.target.value));
                  setStepIdx(0);
                }}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-mono text-slate-900 cursor-pointer"
              >
                {(problemId === 'rec-binary' ? [...sampleBinary, 30] : [...sampleLinear, 99]).map((k) => (
                  <option key={k} value={k}>
                    {k} {(problemId === 'rec-binary' ? sampleBinary : sampleLinear).includes(k) ? '' : '(missing)'}
                  </option>
                ))}
              </select>
            </label>
          )}

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={safeIdx === 0}
              aria-label="Previous trace step"
              className="rounded p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="px-2 text-xs font-mono tabular-nums text-slate-700">
              {safeIdx + 1} / {events.length}
            </span>
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(events.length - 1, i + 1))}
              disabled={safeIdx >= events.length - 1}
              aria-label="Next trace step"
              className="rounded p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              aria-label="Reset trace"
              className="rounded p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {isSearch && (
        <p className="mb-3 font-mono text-xs text-slate-600">
          Array: [{(problemId === 'rec-binary' ? sampleBinary : sampleLinear).join(', ')}]
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Active Call Stack</span>
            <span className="text-[11px] font-mono text-slate-500">Top ↑</span>
          </div>
          <div className="flex min-h-[168px] flex-col-reverse gap-1.5 justify-start">
            {current?.stack.map((frame, i) => {
              const isTop = i === current.stack.length - 1;
              return (
                <div
                  key={`${i}-${frame}`}
                  className={`flex items-center justify-between rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                    isTop
                      ? current.type === 'call'
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <span>{frame}</span>
                  {isTop && (
                    <span className="text-[10px] font-sans font-semibold">
                      {current.type === 'call' ? 'PUSH' : 'RETURN'}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">Current Event</span>
              <span
                className={`text-xs font-semibold ${
                  current?.type === 'call' ? 'text-blue-700' : 'text-emerald-700'
                }`}
              >
                {current?.type === 'call' ? '→ Recursive Call' : '← Stack Unwind'}
              </span>
            </div>
            <p className="font-mono text-sm font-semibold text-slate-900 mt-1">{current?.label}</p>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{current?.detail}</p>
          </div>

          <div className="mt-4 max-h-32 overflow-y-auto border-t border-slate-100 pt-2 space-y-1">
            {events.map((ev, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`w-full rounded px-2 py-1 text-left font-mono text-[11px] transition-colors cursor-pointer ${
                  i === safeIdx
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
                style={{ paddingLeft: `${8 + ev.depth * 10}px` }}
              >
                {ev.type === 'call' ? '▸' : '◂'} {ev.label} — {ev.detail}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
