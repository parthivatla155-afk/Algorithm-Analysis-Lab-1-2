import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { HanoiMove } from '../types';

const ROD_LABELS = ['A (Source)', 'B (Auxiliary)', 'C (Destination)'];
const ROD_SHORT = ['A', 'B', 'C'];
const DISK_COLORS = [
  'bg-blue-700 border-blue-800 text-white',
  'bg-sky-600 border-sky-700 text-white',
  'bg-teal-600 border-teal-700 text-white',
  'bg-slate-700 border-slate-800 text-white',
  'bg-indigo-600 border-indigo-700 text-white',
  'bg-amber-600 border-amber-700 text-white',
];

function generateHanoiMoves(n: number): HanoiMove[] {
  const rods: [number[], number[], number[]] = [
    Array.from({ length: n }, (_, i) => n - i),
    [],
    [],
  ];
  const moves: HanoiMove[] = [
    {
      step: 0,
      disk: 0,
      from: -1,
      to: -1,
      rods: [[...rods[0]], [...rods[1]], [...rods[2]]],
    },
  ];

  const solve = (k: number, src: number, aux: number, dest: number) => {
    if (k <= 0) return;
    solve(k - 1, src, dest, aux);
    const disk = rods[src].pop()!;
    rods[dest].push(disk);
    moves.push({
      step: moves.length,
      disk,
      from: src,
      to: dest,
      rods: [[...rods[0]], [...rods[1]], [...rods[2]]],
    });
    solve(k - 1, aux, src, dest);
  };

  solve(n, 0, 1, 2);
  return moves;
}

export function TowerOfHanoiSimulator() {
  const [diskCount, setDiskCount] = useState(3);
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(650);

  const moves = useMemo(() => generateHanoiMoves(diskCount), [diskCount]);
  const totalMoves = moves.length - 1;
  const activeState = moves[Math.min(currentStep, totalMoves)];

  useEffect(() => {
    if (!playing) return;
    if (currentStep >= totalMoves) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setCurrentStep((s) => Math.min(s + 1, totalMoves));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, currentStep, totalMoves, speedMs]);

  const handleDiskChange = (n: number) => {
    setPlaying(false);
    setDiskCount(n);
    setCurrentStep(0);
  };

  const handlePlayToggle = () => {
    if (currentStep >= totalMoves) {
      setCurrentStep(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const handleReset = () => {
    setPlaying(false);
    setCurrentStep(0);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 no-print">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Interactive Tower of Hanoi Simulator
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Step {activeState.step} of {totalMoves} (2<sup>{diskCount}</sup> − 1 minimum moves)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <span>Disks (N)</span>
            <select
              value={diskCount}
              onChange={(e) => handleDiskChange(Number(e.target.value))}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} ({Math.pow(2, n) - 1} moves)
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <span>Speed</span>
            <select
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 cursor-pointer"
            >
              <option value={950}>Slow</option>
              <option value={650}>Normal</option>
              <option value={280}>Fast</option>
            </select>
          </label>
        </div>
      </div>

      {/* Stage + Move Log Split */}
      <div className="grid gap-5 lg:grid-cols-3 items-stretch">
        <div className="lg:col-span-2 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
          {/* Active move readout */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <span className="font-mono text-xs font-medium text-slate-900">
              {activeState.step === 0
                ? 'Initial state: all disks stacked on Rod A'
                : `Move ${activeState.step}: Disk ${activeState.disk} from Rod ${ROD_SHORT[activeState.from]} → Rod ${ROD_SHORT[activeState.to]}`}
            </span>
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
              {activeState.step === totalMoves ? 'Complete' : playing ? 'Running' : 'Paused'}
            </span>
          </div>

          {/* 3 Rods Stage */}
          <div className="grid grid-cols-3 gap-4 items-end pt-6 pb-2">
            {activeState.rods.map((rod, rodIdx) => (
              <div key={rodIdx} className="flex flex-col items-center">
                <div className="relative flex h-48 w-full flex-col-reverse items-center justify-start px-2">
                  {/* Vertical peg */}
                  <div
                    className="pointer-events-none absolute bottom-0 left-1/2 h-44 w-2 -translate-x-1/2 rounded-t bg-slate-300"
                    aria-hidden="true"
                  />
                  {/* Disks */}
                  {rod.map((diskSize) => {
                    const widthPct = 30 + (diskSize / Math.max(diskCount, 1)) * 66;
                    const isMoved = activeState.disk === diskSize && activeState.to === rodIdx;
                    const colorClass = DISK_COLORS[(diskSize - 1) % DISK_COLORS.length];
                    return (
                      <div
                        key={diskSize}
                        style={{ width: `${widthPct}%` }}
                        className={`relative z-10 flex h-6 items-center justify-center rounded-md border font-mono text-[11px] font-semibold tabular-nums transition-transform duration-200 ${colorClass} ${
                          isMoved ? '-translate-y-1 shadow-sm' : ''
                        }`}
                      >
                        {diskSize}
                      </div>
                    );
                  })}
                </div>
                {/* Base platform */}
                <div className="h-2.5 w-full rounded bg-slate-800" />
                <span className="mt-2 text-xs font-medium text-slate-700 whitespace-nowrap">
                  {ROD_LABELS[rodIdx]}
                </span>
              </div>
            ))}
          </div>

          {/* Playback Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCurrentStep((s) => Math.max(0, s - 1));
              }}
              disabled={currentStep === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentStep >= totalMoves ? 'Replay' : 'Play'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCurrentStep((s) => Math.min(totalMoves, s + 1));
              }}
              disabled={currentStep >= totalMoves}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <span>Step</span>
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Synchronized Move Sequence */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800">Move Sequence</span>
            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
              {totalMoves} moves
            </span>
          </div>
          <div className="max-h-72 lg:max-h-[340px] overflow-y-auto divide-y divide-slate-100">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCurrentStep(0);
              }}
              className={`w-full px-4 py-2 text-left text-xs transition-colors cursor-pointer ${
                activeState.step === 0
                  ? 'bg-slate-900 text-white font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              0. Initial stack on Rod A
            </button>
            {moves.slice(1).map((m) => {
              const isActive = m.step === activeState.step;
              return (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setCurrentStep(m.step);
                  }}
                  className={`w-full px-4 py-2 text-left font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m.step}. Disk {m.disk}: {ROD_SHORT[m.from]} → {ROD_SHORT[m.to]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
