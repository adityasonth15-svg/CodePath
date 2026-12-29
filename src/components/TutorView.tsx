import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Clock,
  Code2,
  Eye,
  FileCode2,
  Target,
} from 'lucide-react';
import type { NavSection } from '../types';
import { PythonCodeBlock } from './CodeDisplay';

const PLANNED_CAPABILITIES = [
  {
    title: 'Concept Explanations',
    description:
      'Step-by-step explanations for Python syntax, loops, functions, OOP, recursion, and standard-library modules.',
  },
  {
    title: 'Traceback Hints',
    description:
      'Beginner-friendly hints to understand common Python errors before revealing suggested fixes.',
  },
  {
    title: 'Practice Feedback',
    description:
      'Optional guidance for reviewing readability, edge cases, and time complexity on practice solutions.',
  },
];

export function TutorView({
  contextPrefill,
  onClearPrefill,
  onTryCodeInPlayground,
  onVisualizeCode,
  onNavigate,
}: {
  contextPrefill?: { code: string; error?: string; topicTitle?: string } | null;
  onClearPrefill: () => void;
  onTryCodeInPlayground: (code: string, title?: string) => void;
  onVisualizeCode: (code: string) => void;
  onNavigate: (section: NavSection) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="cp-card-accent rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)]/80">
            <Clock className="w-3.5 h-3.5" />
            <span>Planned Future Feature</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--accent-ink)] tracking-tight leading-tight">
            AI Python Tutor — Coming Soon
          </h1>
          <p className="text-sm text-[var(--accent-ink)]/85 leading-relaxed font-medium">
            This space is reserved for a future update to CodePath. All core Python learning tools are available right now with no login, backend, or API key required.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--accent-ink)] text-[var(--accent)] text-xs font-mono font-bold uppercase tracking-wider">
            <Bot className="w-4 h-4" />
            <span>Coming Soon</span>
          </span>
        </div>
      </div>

      {/* Optional Prefilled Code Handoff */}
      {contextPrefill && (
        <div className="cp-card rounded-xl p-5 space-y-4 border-[var(--border-strong)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono text-[var(--text-dim)]">Carried-over Python snippet</p>
              <h2 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                {contextPrefill.topicTitle || 'Your Python Code'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onTryCodeInPlayground(
                    contextPrefill.code,
                    contextPrefill.topicTitle || 'CodePath Snippet'
                  )
                }
                className="cp-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Run in Playground</span>
              </button>
              <button
                type="button"
                onClick={() => onVisualizeCode(contextPrefill.code)}
                className="cp-btn-ghost inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Step-by-Step Visualizer</span>
              </button>
              <button
                type="button"
                onClick={onClearPrefill}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-1"
              >
                Dismiss
              </button>
            </div>
          </div>

          <PythonCodeBlock code={contextPrefill.code} showLineNumbers={false} />

          {contextPrefill.error && (
            <pre className="p-3 rounded-lg bg-[var(--bg-canvas)] border border-rose-500/30 font-mono text-xs text-rose-300 whitespace-pre-wrap">
              {contextPrefill.error}
            </pre>
          )}
        </div>
      )}

      {/* Planned Scope */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
            What&apos;s Planned for This Module
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            The AI Python Tutor is not active in this version of CodePath and is not required for any learning feature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANNED_CAPABILITIES.map((item, idx) => (
            <div key={item.title} className="cp-card rounded-xl p-5 space-y-2.5">
              <p className="text-xs font-mono font-bold text-[var(--accent)] tabular-nums">
                0{idx + 1} · Planned
              </p>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Learning Tools Right Now */}
      <section className="cp-card-light rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--surface-light-ink)] tracking-tight">
            Keep Learning Right Now on CodePath
          </h2>
          <p className="text-xs text-[var(--surface-light-muted)] mt-0.5">
            Everything you need to practice, test, and understand Python line by line works directly in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: 'roadmap' as NavSection,
              label: 'Python Roadmap',
              sub: '22 lessons & notes',
              icon: BookOpen,
            },
            {
              id: 'playground' as NavSection,
              label: 'Code Playground',
              sub: 'Live Python execution',
              icon: Code2,
            },
            {
              id: 'visualizer' as NavSection,
              label: 'Code Visualizer',
              sub: 'Trace line by line',
              icon: Eye,
            },
            {
              id: 'practice' as NavSection,
              label: 'Practice Arena',
              sub: 'MCQs & explanations',
              icon: Target,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className="cp-card-interactive rounded-xl p-4 text-left flex flex-col justify-between gap-4 group"
              >
                <div className="flex items-center justify-between text-[var(--accent)]">
                  <Icon className="w-4 h-4" />
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-dim)] group-hover:text-[var(--accent)] transition-colors" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">{tool.label}</p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{tool.sub}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('cheatsheet')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--surface-light-ink)] hover:underline"
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>Or browse the Quick Reference Cheatsheet</span>
        </button>
      </section>
    </div>
  );
}
