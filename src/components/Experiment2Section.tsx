import { useState } from 'react';
import { COURSE_META } from '../data/courseData';
import { EXP2_Q1_PROBLEMS, EXP2_Q2_DECTOHEX, EXP2_Q3_HANOI } from '../data/exp2Data';
import { Language } from '../types';
import { CodeBlock } from './CodeBlock';
import { DecToHexVisualizer } from './DecToHexVisualizer';
import { RecursiveVisualizer } from './RecursiveVisualizer';
import { TowerOfHanoiSimulator } from './TowerOfHanoiSimulator';

interface Experiment2SectionProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Experiment2Section({ language, onLanguageChange }: Experiment2SectionProps) {
  const [activeQ1Id, setActiveQ1Id] = useState(EXP2_Q1_PROBLEMS[0].id);
  const activeQ1 = EXP2_Q1_PROBLEMS.find((p) => p.id === activeQ1Id) ?? EXP2_Q1_PROBLEMS[0];

  return (
    <section id="exp2" className="scroll-mt-24 py-16 border-t border-slate-200">
      {/* Experiment Header */}
      <div className="mb-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
          <span className="text-blue-700 font-semibold">Experiment 02</span>
          <span aria-hidden="true">·</span>
          <span>Academic Year {COURSE_META.exp2Year}</span>
          <span aria-hidden="true">·</span>
          <span>CO1</span>
          <span aria-hidden="true">·</span>
          <span>5 Marks per Question</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          Recursive Algorithms & Problem Solving
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
          {COURSE_META.exp2Objective} Includes recursive versions of all five core problems,
          decimal-to-hexadecimal conversion, and the Tower of Hanoi puzzle with live visualizers.
        </p>
      </div>

      {/* Question 1: Five Recursive Problems */}
      <div className="mb-16 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h3 className="font-display text-xl font-semibold text-slate-900">
            Question 1. Recursive Solutions (Five Core Problems)
          </h3>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">CO1 · L3 · 5 Marks</span>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 no-print"
          role="tablist"
          aria-label="Experiment 2 recursive problems"
        >
          {EXP2_Q1_PROBLEMS.map((p) => {
            const active = p.id === activeQ1Id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveQ1Id(p.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.number} {p.title}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-7">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span className="font-mono font-semibold text-blue-700">Problem {activeQ1.number}</span>
              <span aria-hidden="true">·</span>
              <span>Recursive Approach</span>
              <span aria-hidden="true">·</span>
              <span>{activeQ1.co} / {activeQ1.ll}</span>
            </div>
            <h4 className="font-display text-2xl font-bold text-slate-900">{activeQ1.title}</h4>
            <p className="mt-1.5 text-sm text-slate-600">{activeQ1.subtitle}</p>
          </div>

          {/* Recurrence & Base Case */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-600 mb-1">Base Case</div>
              <div className="font-mono text-sm font-semibold text-slate-900">{activeQ1.baseCase}</div>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs font-semibold text-blue-800 mb-1">Recurrence Relation</div>
              <div className="font-mono text-sm font-semibold text-blue-950">{activeQ1.recurrence}</div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-700">{activeQ1.idea}</p>

          {/* Complexities */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {activeQ1.timeComplexities.map((tc) => (
              <div key={tc.caseLabel} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <div className="text-xs text-slate-500 mb-1">{tc.caseLabel}</div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {tc.value}
                </div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{tc.reason}</p>
              </div>
            ))}
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs text-blue-800 mb-1">Stack Space</div>
              <div className="font-mono text-lg font-bold text-blue-900 tabular-nums">
                {activeQ1.spaceComplexity.value}
              </div>
              <p className="mt-1.5 text-xs text-blue-900/80 leading-relaxed">
                {activeQ1.spaceComplexity.reason}
              </p>
            </div>
          </div>

          <CodeBlock
            code={activeQ1.code}
            language={language}
            onLanguageChange={onLanguageChange}
            title={`Exp 02 · ${activeQ1.title} (Recursive)`}
          />

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                <tr>
                  <th className="px-4 py-2.5 w-16">Case</th>
                  <th className="px-4 py-2.5">Input</th>
                  <th className="px-4 py-2.5">Expected Output</th>
                  <th className="px-4 py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeQ1.testCases.map((tc) => (
                  <tr key={tc.id}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-slate-500">{tc.id}</td>
                    <td className="px-4 py-2.5 font-mono text-slate-900">{tc.input}</td>
                    <td className="px-4 py-2.5 font-mono font-semibold text-emerald-700">{tc.expected}</td>
                    <td className="px-4 py-2.5 text-slate-600">{tc.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <RecursiveVisualizer problemId={activeQ1.id} />
        </div>
      </div>

      {/* Question 2: Decimal to Hexadecimal */}
      <div className="mb-16 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h3 className="font-display text-xl font-semibold text-slate-900">
            Question 2. {EXP2_Q2_DECTOHEX.title}
          </h3>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">CO1 · L3 · 5 Marks</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-7">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-600 mb-1">Base Case</div>
              <div className="font-mono text-sm font-semibold text-slate-900">
                {EXP2_Q2_DECTOHEX.baseCase}
              </div>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs font-semibold text-blue-800 mb-1">Recursive Formula</div>
              <div className="font-mono text-sm font-semibold text-blue-950">
                {EXP2_Q2_DECTOHEX.recurrence}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">Approach</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{EXP2_Q2_DECTOHEX.idea}</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-slate-900 mb-2">Constraints</h4>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                {EXP2_Q2_DECTOHEX.constraints.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs text-slate-500 mb-1">Time Complexity</div>
              <div className="font-mono text-lg font-bold text-slate-900">O(log₁₆ n)</div>
              <p className="mt-1 text-xs text-slate-600">One call per hexadecimal digit.</p>
            </div>
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs text-blue-800 mb-1">Stack Space</div>
              <div className="font-mono text-lg font-bold text-blue-900">O(log₁₆ n)</div>
              <p className="mt-1 text-xs text-blue-900/80">At most 16 frames for any 64-bit integer.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs text-slate-500 mb-1">Sample Output</div>
              <pre className="font-mono text-xs text-slate-800 whitespace-pre-wrap mt-1">
                {EXP2_Q2_DECTOHEX.sampleOutput}
              </pre>
            </div>
          </div>

          <CodeBlock
            code={EXP2_Q2_DECTOHEX.code}
            language={language}
            onLanguageChange={onLanguageChange}
            title="Exp 02 Q2 · Decimal to Hexadecimal (Recursive)"
          />

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                <tr>
                  <th className="px-4 py-2.5 w-16">Case</th>
                  <th className="px-4 py-2.5">Decimal Input</th>
                  <th className="px-4 py-2.5">Hex Output</th>
                  <th className="px-4 py-2.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EXP2_Q2_DECTOHEX.testCases.map((tc) => (
                  <tr key={tc.id}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-slate-500">{tc.id}</td>
                    <td className="px-4 py-2.5 font-mono text-slate-900">{tc.input}</td>
                    <td className="px-4 py-2.5 font-mono font-semibold text-emerald-700">{tc.expected}</td>
                    <td className="px-4 py-2.5 text-slate-600">{tc.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <DecToHexVisualizer />
        </div>
      </div>

      {/* Question 3: Tower of Hanoi */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h3 className="font-display text-xl font-semibold text-slate-900">
            Question 3. {EXP2_Q3_HANOI.title}
          </h3>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">CO1 · L3 · 5 Marks</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-7">
          <p className="text-sm leading-relaxed text-slate-700">
            Given three rods—<strong className="text-slate-900">A (Source)</strong>,{' '}
            <strong className="text-slate-900">B (Auxiliary)</strong>, and{' '}
            <strong className="text-slate-900">C (Destination)</strong>—and{' '}
            <strong className="text-slate-900">N</strong> disks initially stacked on Rod A in
            decreasing size order, transfer the entire stack to Rod C moving only one disk at a
            time and never placing a larger disk onto a smaller disk.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
              <div className="text-xs font-semibold text-blue-800 mb-1">Recurrence Relation</div>
              <div className="font-mono text-sm font-bold text-blue-950">T(n) = 2T(n − 1) + 1</div>
              <p className="text-xs text-blue-900/80 mt-1">Base: T(1) = 1, T(0) = 0</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs text-slate-500 mb-1">Minimum Moves / Time</div>
              <div className="font-mono text-sm font-bold text-slate-900">2ⁿ − 1  ⇒  O(2ⁿ)</div>
              <p className="text-xs text-slate-600 mt-1">N=3 → 7 · N=4 → 15 · N=10 → 1,023</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs text-slate-500 mb-1">Auxiliary Stack Space</div>
              <div className="font-mono text-sm font-bold text-slate-900">O(n)</div>
              <p className="text-xs text-slate-600 mt-1">Max call-stack depth equals N disks.</p>
            </div>
          </div>

          <ol className="space-y-1.5 text-xs font-mono text-slate-700 bg-slate-50 rounded-lg border border-slate-200 p-4">
            {EXP2_Q3_HANOI.algorithmSteps.map((s, idx) => (
              <li key={idx} className="leading-relaxed">
                <span className="text-slate-400 mr-2 tabular-nums">{idx + 1}.</span>
                {s}
              </li>
            ))}
          </ol>

          <TowerOfHanoiSimulator />

          <CodeBlock
            code={EXP2_Q3_HANOI.code}
            language={language}
            onLanguageChange={onLanguageChange}
            title="Exp 02 Q3 · Tower of Hanoi (Recursive)"
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-4 py-2.5">Case</th>
                    <th className="px-4 py-2.5">Input</th>
                    <th className="px-4 py-2.5">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {EXP2_Q3_HANOI.testCases.map((tc) => (
                    <tr key={tc.id}>
                      <td className="px-4 py-2.5 font-mono font-semibold text-slate-500">{tc.id}</td>
                      <td className="px-4 py-2.5 font-mono text-slate-900">{tc.input}</td>
                      <td className="px-4 py-2.5 font-mono font-semibold text-emerald-700">{tc.expected}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-700 mb-1.5">
                Sample Output (N = 3)
              </div>
              <pre className="font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {EXP2_Q3_HANOI.sampleOutput}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
