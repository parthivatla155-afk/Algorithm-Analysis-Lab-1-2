import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CodeSnippets, Language } from '../types';

interface CodeBlockProps {
  code: CodeSnippets;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  title?: string;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'c', label: 'C' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
];

export function CodeBlock({ code, language, onLanguageChange, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const currentCode = code[language];
  const lines = currentCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex items-center gap-1 rounded-lg bg-slate-800/80 p-1"
            role="tablist"
            aria-label="Programming language"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onLanguageChange(opt.id)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    active
                      ? 'bg-slate-100 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {title && (
            <span className="hidden sm:inline truncate text-xs text-slate-400 font-mono">
              {title}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 hover:text-white whitespace-nowrap shrink-0 cursor-pointer no-print focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4">
        <pre className="text-[13px] leading-6 font-mono text-slate-100">
          <code>
            {lines.map((line, idx) => (
              <span key={idx} className="table-row">
                <span className="table-cell select-none pr-4 text-right text-slate-500 tabular-nums">
                  {idx + 1}
                </span>
                <span className="table-cell">{line || ' '}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
