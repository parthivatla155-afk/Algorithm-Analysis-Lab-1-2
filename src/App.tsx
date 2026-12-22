import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ComparisonSection } from './components/ComparisonSection';
import { Experiment1Section } from './components/Experiment1Section';
import { Experiment2Section } from './components/Experiment2Section';
import { TopBar } from './components/TopBar';
import { COURSE_META, COURSE_OUTCOMES } from './data/courseData';
import { Language } from './types';

export default function App() {
  const [language, setLanguage] = useState<Language>('c');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar onPrint={handlePrint} />

      <main className="mx-auto max-w-6xl px-6">
        {/* Overview / Hero Section */}
        <section id="overview" className="scroll-mt-24 pt-14 pb-16">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-4">
              <span>{COURSE_META.institution}</span>
              <span aria-hidden="true">·</span>
              <span>{COURSE_META.programme} {COURSE_META.semester}</span>
              <span aria-hidden="true">·</span>
              <span>{COURSE_META.courseCode}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12]">
              {COURSE_META.courseName} — Complete Lab Solutions
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
              Full written theory, five-step problem-solving breakdowns, verified C / Java / Python
              implementations, test cases, and interactive trace visualizers for Experiments 01 and 02.
            </p>
          </div>

          {/* Two Experiment Jump Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 items-stretch">
            <a
              href="#exp1"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-blue-700">Experiment 01</span>
                  <span>{COURSE_META.exp1Year} · CO1</span>
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Iterative Algorithms & Fundamentals
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Hemant Jain (Chapter 2) theory plus Sum of n, Factorial, Fibonacci, Linear Search,
                  and Binary Search—each with Constraints, Ideas, Complexities, Code, and Testing.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 group-hover:translate-x-0.5 transition-transform">
                <span>View Experiment 01</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </a>

            <a
              href="#exp2"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-blue-700">Experiment 02</span>
                  <span>{COURSE_META.exp2Year} · CO1</span>
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Recursive Solutions & Tower of Hanoi
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Recursive versions of all five core problems with call-stack tracing, recursive
                  Decimal to Hexadecimal conversion, and an animated Tower of Hanoi simulator.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 group-hover:translate-x-0.5 transition-transform">
                <span>View Experiment 02</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </a>
          </div>

          {/* Course Outcomes Reference Table */}
          <div className="mt-12 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Course Outcomes ({COURSE_META.courseCode})
              </h3>
              <span className="text-xs text-slate-500">
                Branches: {COURSE_META.branch}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-slate-200">
              {COURSE_OUTCOMES.map((co) => (
                <div key={co.code} className="bg-white p-4">
                  <div className="font-mono text-xs font-semibold text-blue-700 mb-1">
                    {co.code}
                    {co.code === 'CO1' && (
                      <span className="ml-2 font-sans font-normal text-slate-500">
                        · Mapped to Exp 01 &amp; 02
                      </span>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{co.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experiment 01 */}
        <Experiment1Section language={language} onLanguageChange={setLanguage} />

        {/* Experiment 02 */}
        <Experiment2Section language={language} onLanguageChange={setLanguage} />

        {/* Iterative vs Recursive Comparison */}
        <ComparisonSection />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-slate-500">
          <span>
            {COURSE_META.institution} · {COURSE_META.courseName} ({COURSE_META.courseCode})
          </span>
          <div className="flex items-center gap-5 no-print">
            <a href="#exp1" className="hover:text-slate-900 transition-colors">
              Experiment 01
            </a>
            <a href="#exp2" className="hover:text-slate-900 transition-colors">
              Experiment 02
            </a>
            <a href="#complexity" className="hover:text-slate-900 transition-colors">
              Comparison
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
