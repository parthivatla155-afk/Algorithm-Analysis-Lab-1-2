import { useMemo, useState } from 'react';

const HEX = '0123456789ABCDEF';
const PRESETS = [0, 10, 255, 2026, 4095, -42];

interface DivStep {
  depth: number;
  dividend: number;
  quotient: number;
  remainder: number;
  hexDigit: string;
}

export function DecToHexVisualizer() {
  const [rawInput, setRawInput] = useState('2026');

  const analysis = useMemo(() => {
    const num = Number(rawInput);
    if (rawInput.trim() === '' || !Number.isSafeInteger(num)) {
      return { error: 'Enter a valid decimal integer (e.g., 2026 or -42).', isNegative: false, steps: [] as DivStep[], hex: '' };
    }
    if (num === 0) {
      return { error: '', isNegative: false, steps: [] as DivStep[], hex: '0' };
    }
    const isNegative = num < 0;
    let cur = Math.abs(num);
    const steps: DivStep[] = [];
    let depth = 0;
    while (cur > 0) {
      const quotient = Math.floor(cur / 16);
      const remainder = cur % 16;
      steps.push({
        depth,
        dividend: cur,
        quotient,
        remainder,
        hexDigit: HEX[remainder],
      });
      cur = quotient;
      depth++;
    }
    const digits = [...steps].reverse().map((s) => s.hexDigit).join('');
    return {
      error: '',
      isNegative,
      steps,
      hex: (isNegative ? '-' : '') + digits,
    };
  }, [rawInput]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 no-print">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Interactive Base-16 Recursion Tracer
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            See how recursive calls stack remainders and print MSB → LSB on unwind.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setRawInput(String(p))}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                rawInput === String(p)
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-4">
        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          <span>Decimal integer</span>
          <input
            type="number"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="w-40 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </label>

        {!analysis.error && (
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-slate-500">Hexadecimal output:</span>
            <span className="font-mono text-lg font-bold tracking-wider text-blue-800">
              {analysis.hex}
            </span>
          </div>
        )}
      </div>

      {analysis.error ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
          Warning: {analysis.error}
        </div>
      ) : analysis.steps.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
          Wrapper detects <span className="font-mono font-semibold text-slate-900">n == 0</span> and outputs{' '}
          <span className="font-mono font-semibold text-blue-800">"0"</span> immediately without entering recursion.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
              1. Descending Calls (Push Phase)
            </div>
            <table className="w-full text-left text-xs font-mono tabular-nums">
              <thead className="border-b border-slate-100 text-slate-500">
                <tr>
                  <th className="px-3 py-1.5 font-medium">Call</th>
                  <th className="px-3 py-1.5 font-medium">n ÷ 16</th>
                  <th className="px-3 py-1.5 font-medium">Rem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {analysis.steps.map((s) => (
                  <tr key={s.depth}>
                    <td className="px-3 py-1.5 text-slate-900">toHex({s.dividend})</td>
                    <td className="px-3 py-1.5 text-slate-600">{s.quotient}</td>
                    <td className="px-3 py-1.5 text-blue-800 font-semibold">
                      {s.remainder} ({s.hexDigit})
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50/60">
                  <td className="px-3 py-1.5 text-slate-500">toHex(0)</td>
                  <td className="px-3 py-1.5 text-slate-400" colSpan={2}>
                    Base case → return
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between">
            <div>
              <div className="mb-3 text-xs font-semibold text-slate-700">
                2. Unwinding Prints (MSB → LSB)
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {analysis.isNegative && (
                  <div className="flex flex-col items-center rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 font-mono">
                    <span className="text-base font-bold text-slate-900">−</span>
                    <span className="text-[10px] text-slate-500">sign</span>
                  </div>
                )}
                {[...analysis.steps].reverse().map((s, idx) => (
                  <div
                    key={s.depth}
                    className="flex flex-col items-center rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 font-mono"
                  >
                    <span className="text-base font-bold text-blue-900">{s.hexDigit}</span>
                    <span className="text-[10px] text-blue-700">
                      print #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-600 border-t border-slate-100 pt-2.5">
              Depth: <span className="font-mono font-semibold text-slate-900">{analysis.steps.length}</span> frame{analysis.steps.length === 1 ? '' : 's'}
              {' · '}Each frame prints its remainder only after <span className="font-mono">toHex(n / 16)</span> completes.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
