import { useState } from 'react';
import { COMPARISON_ROWS } from '../data/courseData';

export function ComparisonSection() {
  const [n, setN] = useState(12);

  const width = 560;
  const height = 220;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yCap = Math.min(Math.pow(2, n), 1024);
  const toX = (k: number) => padL + (k / n) * plotW;
  const toY = (val: number) => {
    const clamped = Math.min(val, yCap);
    return padT + plotH - (clamped / Math.max(yCap, 1)) * plotH;
  };

  const makePath = (fn: (k: number) => number) => {
    const pts: string[] = [];
    for (let k = 1; k <= n; k++) {
      pts.push(`${k === 1 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(fn(k)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const expVal = Math.pow(2, n);
  const logVal = Math.max(1, Math.ceil(Math.log2(n)));

  return (
    <section id="complexity" className="scroll-mt-24 py-16 border-t border-slate-200">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs font-medium text-blue-700 mb-2">Synthesis & Analysis</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          Iterative vs. Recursive Comparison
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
          Side-by-side summary of time complexity, auxiliary memory, recurrence relations, and
          practical trade-offs across every problem in Experiments 01 and 02.
        </p>
      </div>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white mb-10">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Problem</th>
              <th className="px-4 py-3">Iterative Time</th>
              <th className="px-4 py-3">Iterative Space</th>
              <th className="px-4 py-3">Recursive Time</th>
              <th className="px-4 py-3">Recursive Space</th>
              <th className="px-4 py-3">Recurrence</th>
              <th className="px-4 py-3">Key Takeaway</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.problem} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{row.problem}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{row.experiment}</div>
                </td>
                <td className="px-4 py-3 font-mono tabular-nums text-slate-800">{row.iterTime}</td>
                <td className="px-4 py-3 font-mono tabular-nums text-slate-800">{row.iterSpace}</td>
                <td className="px-4 py-3 font-mono tabular-nums text-slate-800">{row.recTime}</td>
                <td className="px-4 py-3 font-mono tabular-nums text-slate-800">{row.recSpace}</td>
                <td className="px-4 py-3 font-mono text-blue-800 whitespace-nowrap">{row.recurrence}</td>
                <td className="px-4 py-3 text-slate-600 leading-relaxed max-w-[220px]">{row.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Growth Rate Explorer */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Asymptotic Growth Rate Explorer
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Compare how operations scale across Binary Search O(log n), loops O(n), and Tower of Hanoi / naive Fibonacci O(2ⁿ).
            </p>
          </div>
          <label className="flex items-center gap-3 text-xs font-medium text-slate-700 no-print">
            <span className="font-mono tabular-nums">n = {n}</span>
            <input
              type="range"
              min={4}
              max={16}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-36 accent-blue-700 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 items-center">
          <div className="lg:col-span-2 overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto max-h-60"
              role="img"
              aria-label={`Growth curves for O(log n), O(n), and O(2^n) up to n equals ${n}`}
            >
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = padT + plotH * (1 - frac);
                const labelVal = Math.round(yCap * frac);
                return (
                  <g key={frac}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={width - padR}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray={frac === 0 ? undefined : '3 3'}
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {labelVal}
                    </text>
                  </g>
                );
              })}

              {/* X-axis */}
              <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#cbd5e1" />
              {[1, Math.round(n / 2), n].map((tick) => (
                <text
                  key={tick}
                  x={toX(tick)}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10px] font-mono"
                >
                  n={tick}
                </text>
              ))}

              {/* Curves */}
              <path d={makePath((k) => Math.pow(2, k))} fill="none" stroke="#dc2626" strokeWidth="2.5" />
              <path d={makePath((k) => k)} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
              <path d={makePath((k) => Math.max(1, Math.log2(k)))} fill="none" stroke="#059669" strokeWidth="2.5" />
            </svg>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-emerald-700">● O(log₂ n) — Binary Search</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">~{logVal} ops</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-blue-700">● O(n) — Loop / Linear Search</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{n} ops</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-red-700">● O(2ⁿ) — Hanoi / Naive Fib</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {expVal.toLocaleString()} ops
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 pt-1">
              Y-axis caps at {yCap.toLocaleString()} operations for clarity. At n = {n}, O(2ⁿ) performs{' '}
              <span className="font-mono font-semibold text-slate-800">
                {Math.round(expVal / Math.max(1, logVal)).toLocaleString()}×
              </span>{' '}
              more work than Binary Search.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
