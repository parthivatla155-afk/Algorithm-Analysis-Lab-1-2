import { useState } from 'react';
import {
  ALGORITHM_PROPERTIES,
  ASYMPTOTIC_NOTATIONS,
  COURSE_META,
  HEMANT_JAIN_STEPS,
  IMPORTANCE_OF_ALGORITHMS,
} from '../data/courseData';
import { EXP1_PROBLEMS } from '../data/exp1Data';
import { Language } from '../types';
import { CodeBlock } from './CodeBlock';
import { IterativeRunner } from './IterativeRunner';

interface Experiment1SectionProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Experiment1Section({ language, onLanguageChange }: Experiment1SectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeProblemId, setActiveProblemId] = useState(EXP1_PROBLEMS[0].id);

  const activeProblem = EXP1_PROBLEMS.find((p) => p.id === activeProblemId) ?? EXP1_PROBLEMS[0];
  const activeStep = HEMANT_JAIN_STEPS[activeStepIdx];

  return (
    <section id="exp1" className="scroll-mt-24 py-16 border-t border-slate-200">
      {/* Experiment Header */}
      <div className="mb-10 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
          <span className="text-blue-700 font-semibold">Experiment 01</span>
          <span aria-hidden="true">·</span>
          <span>Academic Year {COURSE_META.exp1Year}</span>
          <span aria-hidden="true">·</span>
          <span>CO1</span>
          <span aria-hidden="true">·</span>
          <span>5 Marks per Question</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
          Algorithm Fundamentals & Iterative Solutions
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
          {COURSE_META.exp1Objective}
        </p>
      </div>

      {/* Question 1 */}
      <div className="mb-16 space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h3 className="font-display text-xl font-semibold text-slate-900">
            Question 1. Importance of Algorithms in Problem Solving — Hemant Jain (Chapter 2)
          </h3>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">CO1 · L2 · 5 Marks</span>
        </div>

        <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700">
          An <strong className="font-semibold text-slate-900">algorithm</strong> is a finite,
          unambiguous, step-by-step computational procedure that transforms well-defined inputs into
          a desired output. In <em className="font-medium">Problem Solving in Data Structures &amp; Algorithms</em>{' '}
          (Hemant Jain, Chapter 2), algorithm design is treated as the decisive bridge between a
          problem statement and a scalable, reliable program.
        </p>

        {/* Five Essential Properties */}
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
            Five Properties of a Valid Algorithm
          </h4>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ALGORITHM_PROPERTIES.map((prop, idx) => (
              <div key={prop.name} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="font-mono text-xs text-blue-700 mb-1 tabular-nums">0{idx + 1}</div>
                <div className="text-sm font-semibold text-slate-900 mb-1.5">{prop.name}</div>
                <p className="text-xs leading-relaxed text-slate-600">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Algorithms Matter */}
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
            Why Algorithms Are Essential in Problem Solving
          </h4>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {IMPORTANCE_OF_ALGORITHMS.map((item) => (
              <div key={item.title} className="border-t border-slate-200 pt-4">
                <h5 className="text-sm font-semibold text-slate-900 mb-1.5">{item.title}</h5>
                <p className="text-xs leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 5-Step Framework from Hemant Jain Ch. 2 */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-4">
            <h4 className="font-display text-base font-semibold text-slate-900">
              Five-Step Problem-Solving Methodology (Hemant Jain, Chapter 2)
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a stage to inspect its role and see how it applies to the Experiment 01 problems below.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 mb-5"
            role="tablist"
            aria-label="Five problem solving steps"
          >
            {HEMANT_JAIN_STEPS.map((step, idx) => {
              const active = idx === activeStepIdx;
              return (
                <button
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {step.title.split('.')[0]}. {step.title.split('. ')[1].split(' & ')[0]}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="md:col-span-2 space-y-2">
              <h5 className="font-display text-base font-semibold text-slate-900">
                {activeStep.title}
              </h5>
              <p className="text-sm font-medium text-slate-800">{activeStep.summary}</p>
              <p className="text-xs leading-relaxed text-slate-600">{activeStep.detail}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-800 mb-1.5">Applied Example</div>
              <p className="text-xs leading-relaxed text-slate-600">{activeStep.example}</p>
            </div>
          </div>
        </div>

        {/* Asymptotic Notations Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[620px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-700 font-semibold">
              <tr>
                <th className="px-4 py-2.5">Notation</th>
                <th className="px-4 py-2.5">Bound Type</th>
                <th className="px-4 py-2.5">Formal Definition</th>
                <th className="px-4 py-2.5">Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ASYMPTOTIC_NOTATIONS.map((n) => (
                <tr key={n.symbol}>
                  <td className="px-4 py-2.5 font-mono font-semibold text-blue-800">{n.symbol}</td>
                  <td className="px-4 py-2.5 font-medium text-slate-900">{n.meaning}</td>
                  <td className="px-4 py-2.5 font-mono text-slate-700">{n.definition}</td>
                  <td className="px-4 py-2.5 text-slate-600">{n.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Question 2: 5 Iterative Problems with All 5 Steps */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Question 2. Iterative Solutions (All Five Required Steps)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Constraints · Ideas Generation · Complexities · Coding (C / Java / Python) · Testing
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 whitespace-nowrap">CO1 · L3 · 5 Marks</span>
        </div>

        {/* Problem Tabs */}
        <div
          className="flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 no-print"
          role="tablist"
          aria-label="Experiment 1 iterative problems"
        >
          {EXP1_PROBLEMS.map((problem) => {
            const active = problem.id === activeProblemId;
            return (
              <button
                key={problem.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveProblemId(problem.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {problem.number} {problem.title}
              </button>
            );
          })}
        </div>

        {/* Selected Problem Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 space-y-8">
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
              <span className="font-mono font-semibold text-blue-700">Problem {activeProblem.number}</span>
              <span aria-hidden="true">·</span>
              <span>Iterative Approach</span>
              <span aria-hidden="true">·</span>
              <span>{activeProblem.co} / {activeProblem.ll}</span>
            </div>
            <h4 className="font-display text-2xl font-bold text-slate-900">
              {activeProblem.title}
            </h4>
            <p className="mt-1.5 text-sm text-slate-600">{activeProblem.subtitle}</p>
          </div>

          {/* Step 1: Constraints & Step 2: Ideas Generation */}
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h5 className="font-display text-sm font-semibold text-slate-900 mb-3">
                Step 1. Constraints
              </h5>
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                {activeProblem.constraints.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-display text-sm font-semibold text-slate-900 mb-3">
                Step 2. Ideas Generation
              </h5>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">{activeProblem.idea}</p>
              <ol className="space-y-1.5 text-xs font-mono text-slate-700 bg-slate-50 rounded-lg border border-slate-200 p-4">
                {activeProblem.algorithmSteps.map((s, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-slate-400 mr-2 tabular-nums">{idx + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Step 3: Complexities */}
          <div>
            <h5 className="font-display text-sm font-semibold text-slate-900 mb-3">
              Step 3. Complexities
            </h5>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeProblem.timeComplexities.map((tc) => (
                <div key={tc.caseLabel} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <div className="text-xs text-slate-500 mb-1">{tc.caseLabel}</div>
                  <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {tc.value}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{tc.reason}</p>
                </div>
              ))}
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
                <div className="text-xs text-blue-800 mb-1">Auxiliary Space</div>
                <div className="font-mono text-lg font-bold text-blue-900 tabular-nums">
                  {activeProblem.spaceComplexity.value}
                </div>
                <p className="mt-1.5 text-xs text-blue-900/80 leading-relaxed">
                  {activeProblem.spaceComplexity.reason}
                </p>
              </div>
            </div>
          </div>

          {/* Step 4: Coding */}
          <div className="space-y-3">
            <h5 className="font-display text-sm font-semibold text-slate-900">
              Step 4. Coding
            </h5>
            <CodeBlock
              code={activeProblem.code}
              language={language}
              onLanguageChange={onLanguageChange}
              title={`Exp 01 · ${activeProblem.title} (Iterative)`}
            />
          </div>

          {/* Step 5: Testing */}
          <div className="space-y-5">
            <h5 className="font-display text-sm font-semibold text-slate-900">
              Step 5. Testing
            </h5>

            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-4 py-2.5 w-16">Case</th>
                    <th className="px-4 py-2.5">Input</th>
                    <th className="px-4 py-2.5">Expected Output</th>
                    <th className="px-4 py-2.5">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeProblem.testCases.map((tc) => (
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

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-700 mb-1.5">Sample Console Output</div>
              <pre className="font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {activeProblem.sampleOutput}
              </pre>
            </div>

            {activeProblem.notes && activeProblem.notes.length > 0 && (
              <p className="text-xs text-slate-600 italic">{activeProblem.notes.join(' ')}</p>
            )}

            <IterativeRunner problemId={activeProblem.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
