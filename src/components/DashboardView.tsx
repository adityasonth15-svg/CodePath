import React, { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Play,
  Terminal,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ROADMAP_TOPICS } from '../data/roadmapTopics';
import { CODING_TEST_TRACKS } from '../data/testSeries';
import { PROJECT_INFO } from '../data/projectInfo';
import type { NavSection } from '../types';

type CardSurfaceTone = 'dark' | 'light' | 'accent';

interface WorkspaceModule {
  id: NavSection;
  index: string;
  title: string;
  desc: string;
  metric: string;
  cta: string;
  tone: CardSurfaceTone;
}

export function DashboardView({
  onNavigate,
  onOpenTopic,
  onOpenCodeInPlayground,
}: {
  onNavigate: (section: NavSection) => void;
  onOpenTopic: (topicId: number) => void;
  onOpenCodeInPlayground: (code: string, title?: string) => void;
}) {
  const {
    data,
    completedTopics,
    activeXp,
    activeStreak,
    activeLevelInfo,
  } = useProgress();

  const totalTopics = ROADMAP_TOPICS.length;
  const completionPct = Math.round((completedTopics.length / totalTopics) * 100);

  const nextTopic = useMemo(() => {
    const firstIncomplete = ROADMAP_TOPICS.find((t) => !completedTopics.includes(t.id));
    return firstIncomplete ?? ROADMAP_TOPICS[0];
  }, [completedTopics]);

  const beginnerDone = completedTopics.filter((id) => id >= 1 && id <= 10).length;
  const intermediateDone = completedTopics.filter((id) => id >= 11 && id <= 16).length;
  const advancedDone = completedTopics.filter((id) => id >= 17 && id <= 22).length;

  const accuracyScore =
    data.progress.best_quiz_score ||
    (data.testResults.length > 0
      ? Math.max(...data.testResults.map((t) => t.score_pct))
      : 0);

  const totalRuns = data.progress.code_runs_count;
  const completedTestsCount = data.testResults.length;

  // All 9 workspace cards preserved in black surface styling
  const modules: WorkspaceModule[] = [
    {
      id: 'roadmap',
      index: '01',
      title: 'Python Roadmap & Studio',
      desc: 'Split-screen curriculum with 22 structured lessons, common pitfalls, micro-exercises, and a live Python editor.',
      metric: `${completedTopics.length} / ${totalTopics} completed`,
      cta: 'Open Roadmap',
      tone: 'dark',
    },
    {
      id: 'playground',
      index: '02',
      title: 'Code Playground',
      desc: 'Write and execute real Python code with instant output, starter templates, and locally saved snippets.',
      metric: `${totalRuns} runs · Browser Pyodide`,
      cta: 'Launch Editor',
      tone: 'dark',
    },
    {
      id: 'visualizer',
      index: '03',
      title: 'Dynamic Code Visualizer',
      desc: 'Step through real Python execution frames to watch variables, call stacks, and stdout evolve line by line.',
      metric: 'Custom code tracing active',
      cta: 'Trace Execution',
      tone: 'dark',
    },
    {
      id: 'tests',
      index: '04',
      title: 'Timed Coding Test Series',
      desc: 'Solve algorithmic Python challenges under a live countdown timer with sample and hidden test cases graded in Pyodide.',
      metric: `${completedTestsCount} / ${CODING_TEST_TRACKS.length} tracks taken`,
      cta: 'Start Test Series',
      tone: 'dark',
    },
    {
      id: 'games',
      index: '05',
      title: 'Code Games',
      desc: 'Six rapid-fire mental tracing drills: Predict the Output, Find the Error, Fill in the Blank, and Debugging.',
      metric: `${data.gameResults.length} sessions recorded`,
      cta: 'Play Challenges',
      tone: 'dark',
    },
    {
      id: 'practice',
      index: '06',
      title: 'Practice Arena',
      desc: 'Shuffled Easy, Medium, and Hard Python MCQs with instant explanations to sharpen exam and interview readiness.',
      metric: `Best accuracy ${data.progress.best_quiz_score}%`,
      cta: 'Practice MCQs',
      tone: 'dark',
    },
    {
      id: 'tutor',
      index: '07',
      title: 'AI Python Tutor',
      desc: 'Planned future feature for guided Python explanations and debugging tips. Not active yet.',
      metric: 'Coming Soon',
      cta: 'View Roadmap Note',
      tone: 'dark',
    },
    {
      id: 'cheatsheet',
      index: '08',
      title: 'Quick Reference Cheatsheet',
      desc: 'Searchable Python built-ins, string, list, and dictionary methods with one-click Playground execution.',
      metric: 'All 5 categories unlocked',
      cta: 'Browse Syntax',
      tone: 'dark',
    },
    {
      id: 'interview',
      index: '09',
      title: 'Interview Prep & Flashcards',
      desc: '24 placement-ready Python interview questions with clean code answers and an active-recall flashcard mode.',
      metric: '24 questions + flashcards',
      cta: 'Open Prep',
      tone: 'dark',
    },
  ];

  return (
    <div className="space-y-8 pb-6">
      {/* 0. INSTITUTIONAL FRONT-PAGE STRIP — Logo + College/Dept | Team & USNs | Project Guide */}
      <section
        aria-label="Institution and project team details"
        className="cp-card-light rounded-2xl p-5 sm:p-6 lg:px-8 lg:py-7"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Column 1: GNDEC Emblem + College & Department */}
          <div className="lg:col-span-4 flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-[var(--surface-light-border)] p-1.5 shadow-xs shrink-0 flex items-center justify-center overflow-hidden">
              <img
                src={PROJECT_INFO.collegeLogo}
                alt={`${PROJECT_INFO.collegeName} emblem`}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base sm:text-[1.15rem] font-extrabold text-[var(--surface-light-ink)] tracking-tight leading-snug">
                {PROJECT_INFO.collegeName}
              </p>
              <p className="text-xs sm:text-[13px] text-[var(--surface-light-muted)] leading-relaxed mt-1">
                {PROJECT_INFO.departmentName}
              </p>
            </div>
          </div>

          {/* Column 2: Team Name + Hairline-Divided Member & USN Rows */}
          <div className="lg:col-span-5 min-w-0 lg:border-l lg:border-[var(--surface-light-border)] lg:pl-8">
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--surface-light-muted)]">
              Team
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-1 ring-black/25 shrink-0"
              />
              <p className="font-display text-base sm:text-lg font-extrabold text-[var(--surface-light-ink)] tracking-tight">
                {PROJECT_INFO.groupNumber} · {PROJECT_INFO.teamName}
              </p>
            </div>
            <ul className="mt-2.5 divide-y divide-[var(--surface-light-border)] border-t border-[var(--surface-light-border)]">
              {PROJECT_INFO.members.map((member) => (
                <li
                  key={member.usn}
                  className="py-2 flex items-center justify-between gap-4 text-xs sm:text-[13px]"
                >
                  <span className="font-medium text-[var(--surface-light-secondary)] truncate">
                    {member.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--surface-light-muted)] tabular-nums tracking-wide shrink-0">
                    {member.usn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Project Guide */}
          <div className="lg:col-span-3 min-w-0 lg:border-l lg:border-[var(--surface-light-border)] lg:pl-8">
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[var(--surface-light-muted)]">
              Project Guide
            </p>
            <p className="font-display text-base sm:text-lg font-extrabold text-[var(--surface-light-ink)] tracking-tight mt-1">
              {PROJECT_INFO.guideName}
            </p>
            <p className="text-xs text-[var(--surface-light-muted)] mt-1.5">
              {PROJECT_INFO.projectType} · {PROJECT_INFO.university}
            </p>
          </div>
        </div>
      </section>

      {/* 1. ARCHITECTURAL 50 / 25 / 25 HERO */}
      <section className="pt-1 lg:pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Hero Copy & Contrasting Yellow + White CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display font-extrabold text-sm tracking-tight">
                  <span className="text-[var(--text-primary)]">Code</span>
                  <span className="text-[var(--accent)]">Path</span>
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-sm bg-[var(--accent)] text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                  {completedTopics.length > 0
                    ? `${data.preferences.learning_goal} · Lv.${activeLevelInfo.level}`
                    : 'PYTHON LEARNING'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[var(--text-primary)] tracking-[-0.035em] leading-[1.06]">
                Master Python from{' '}
                <span className="text-[var(--accent)]">Beginner to Pro</span>
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
                {completedTopics.length > 0
                  ? `You have completed ${completedTopics.length} of ${totalTopics} guided studio lessons and earned ${activeXp} XP in this browser. Continue learning with live Python execution, visual tracing, quizzes, and timed tests.`
                  : 'Welcome to CodePath, a modern browser-based Python learning platform with zero login required—featuring a structured roadmap, tutorials and notes, live Python playground, step-by-step code visualizer, MCQs, timed coding tests, and challenges.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Primary Yellow CTA */}
              <button
                type="button"
                onClick={() => onOpenTopic(nextTopic.id)}
                className="cp-btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {completedTopics.length > 0
                    ? `Continue Lesson ${nextTopic.id}`
                    : 'Start Learning'}
                </span>
              </button>

              {/* High-Contrast Pure White Secondary CTA */}
              <button
                type="button"
                onClick={() => onNavigate('playground')}
                className="cp-btn-light inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm whitespace-nowrap shrink-0"
              >
                <Code2 className="w-4 h-4" />
                <span>Open Playground</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="cp-btn-outline inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap shrink-0"
              >
                <span>Take Timed Test</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
              </button>
            </div>
          </div>

          {/* Right Hero Studio Preview Card — Yellow Header + Black Terminal + Pure White Footer (5 cols) */}
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[var(--border-strong)] flex flex-col justify-between shadow-2xl">
            <div className="px-4 py-3 bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-between text-xs font-bold">
              <div className="flex items-center gap-2 font-mono">
                <Terminal className="w-3.5 h-3.5" />
                <span>next_lesson.py</span>
              </div>
              <span className="font-mono tabular-nums">
                Topic {String(nextTopic.id).padStart(2, '0')} / {totalTopics}
              </span>
            </div>

            <div className="p-5 bg-[var(--bg-code)] font-mono text-xs leading-6 flex-1 overflow-x-auto">
              <pre className="text-[var(--text-primary)] whitespace-pre">
                {nextTopic.starterCode.split('\n').slice(0, 8).join('\n')}
              </pre>
            </div>

            <div className="px-5 py-4 bg-[var(--surface-light)] text-[var(--surface-light-ink)] border-t border-[var(--surface-light-border)] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--surface-light-ink)] truncate">
                  {nextTopic.id}. {nextTopic.title}
                </p>
                <p className="text-[11px] text-[var(--surface-light-muted)] font-mono tabular-nums">
                  {nextTopic.tier} · {nextTopic.duration} · +{nextTopic.xpReward} XP
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenTopic(nextTopic.id)}
                className="cp-btn-dark px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1"
              >
                <span>Open Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4 YELLOW BENTO METRIC CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="cp-card-accent rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-ink)]/80">
            <span>Curriculum Progress</span>
            <span className="font-mono tabular-nums font-bold text-[var(--accent-ink)]">
              {completionPct}%
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[var(--accent-ink)] tracking-tight">
              {completedTopics.length}
              <span className="text-lg font-semibold text-[var(--accent-ink)]/60"> / {totalTopics}</span>
            </p>
            <p className="text-xs font-medium text-[var(--accent-ink)]/75">Topics completed</p>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-black/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-ink)] transition-all duration-500"
                style={{
                  width: `${Math.max(completionPct, completedTopics.length > 0 ? 6 : 4)}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums font-semibold text-[var(--accent-ink)]/75">
              <span>Beg {beginnerDone}/10</span>
              <span>Int {intermediateDone}/6</span>
              <span>Adv {advancedDone}/6</span>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="cp-card-accent rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-ink)]/80">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ink)]"
              />
              <span>Experience Points</span>
            </span>
            <span className="font-mono tabular-nums font-bold text-[var(--accent-ink)]">
              Lv.{activeLevelInfo.level}
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[var(--accent-ink)] tracking-tight">
              {activeXp}
              <span className="text-base font-semibold text-[var(--accent-ink)]/60 ml-1.5">
                XP
              </span>
            </p>
            <p className="text-xs font-medium text-[var(--accent-ink)]/75">
              {activeLevelInfo.title}
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-black/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-ink)] transition-all duration-500"
                style={{ width: `${Math.max(activeLevelInfo.progressPct, 6)}%` }}
              />
            </div>
            <p className="text-[11px] font-mono tabular-nums font-semibold text-[var(--accent-ink)]/75">
              {Math.max(0, activeLevelInfo.nextLevelXp - activeXp)} XP to Level{' '}
              {activeLevelInfo.level + 1}
            </p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="cp-card-accent rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-ink)]/80">
            <span>Best Accuracy</span>
            <span className="font-mono tabular-nums text-[var(--accent-ink)] font-bold">
              {activeStreak}d streak
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[var(--accent-ink)] tracking-tight">
              {accuracyScore}%
            </p>
            <p className="text-xs font-medium text-[var(--accent-ink)]/75">
              Practice & timed exams
            </p>
          </div>
          <div className="h-2 w-full rounded-full bg-black/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-ink)] transition-all duration-500"
              style={{ width: `${Math.max(accuracyScore, 4)}%` }}
            />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="cp-card-accent rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-ink)]/80">
            <span>Code Executions</span>
            <span className="font-mono tabular-nums px-1.5 py-0.5 rounded-xs bg-[var(--accent-ink)] text-[var(--accent)] font-bold">
              Python
            </span>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold font-mono tabular-nums text-[var(--accent-ink)] tracking-tight">
              {totalRuns}
            </p>
            <p className="text-xs font-medium text-[var(--accent-ink)]/75">
              {data.snippets.length} locally saved snippet{data.snippets.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tests')}
            className="text-left text-xs font-bold text-[var(--accent-ink)] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Timed Test Series</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 3. WORKSPACE MODULES BENTO GRID — Black Surface Cards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] tracking-tight">
              Engineering Workspace
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Every interactive Python learning, debugging, and assessment tool directly accessible with no login
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Full Mastery Analytics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="group cp-card-interactive rounded-xl p-6 text-left flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--text-dim)]">
                  <span className="tabular-nums font-bold">{mod.index}</span>
                  <span className="truncate font-medium">{mod.metric}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                    {mod.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">{mod.desc}</p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                <span className="transition-colors text-[var(--text-secondary)] group-hover:text-[var(--accent)] font-semibold">
                  {mod.cta}
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[var(--text-dim)] group-hover:text-[var(--accent)]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. SAVED CODE SNIPPETS & RECENT ACTIVITY (Both Deep Black Surface Cards) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Saved Code Snippets */}
        <div className="cp-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Saved Code Snippets
              </h2>
              <p className="text-xs text-[var(--text-muted)]">Saved locally in this browser</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="text-xs font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              Open Playground →
            </button>
          </div>

          {data.snippets.length === 0 ? (
            <div className="py-8 text-center space-y-3 border-t border-[var(--border-subtle)]">
              <p className="text-xs text-[var(--text-muted)]">
                No saved snippets yet. Save a script in the Code Playground to see it here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('playground')}
                className="cp-btn-primary px-4 py-2 rounded-lg text-xs whitespace-nowrap"
              >
                Write First Snippet
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {data.snippets.slice(0, 4).map((snip) => (
                <div
                  key={snip.snippet_id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {snip.title}
                    </p>
                    <p className="text-xs text-[var(--text-dim)] font-mono truncate">
                      {snip.code.split('\n')[0]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCodeInPlayground(snip.code, snip.title)}
                    className="cp-btn-ghost px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Game & Test Results */}
        <div className="cp-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Recent Challenge Results
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Code Games & Timed Assessment scores saved locally
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('games')}
              className="text-xs font-semibold text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              Play Games →
            </button>
          </div>

          {data.gameResults.length === 0 && data.testResults.length === 0 ? (
            <div className="py-8 text-center space-y-3 border-t border-[var(--border-subtle)]">
              <p className="text-xs text-[var(--text-muted)]">
                No sessions completed yet. Try Code Games or take a timed Python assessment.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="cp-btn-primary px-4 py-2 rounded-lg text-xs whitespace-nowrap"
              >
                Launch Test Series
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {data.testResults.slice(0, 2).map((tr) => (
                <div
                  key={tr.result_id}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {tr.test_title}
                    </p>
                    <p className="text-[var(--text-dim)]">
                      Timed Test · {new Date(tr.completed_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 font-mono tabular-nums">
                    <span className="text-[var(--accent)] font-bold">
                      {tr.score_pct}%
                    </span>
                    <span className="text-[var(--text-secondary)]">+{tr.xp_earned} XP</span>
                  </div>
                </div>
              ))}
              {data.gameResults.slice(0, 3).map((g) => (
                <div
                  key={g.result_id}
                  className="py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {g.game_name}
                    </p>
                    <p className="text-[var(--text-dim)]">
                      Code Game · {new Date(g.completed_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 font-mono tabular-nums">
                    <span className="text-[var(--accent)] font-bold">
                      {g.score}/{g.max_score}
                    </span>
                    <span className="text-[var(--text-secondary)]">+{g.xp_earned} XP</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
