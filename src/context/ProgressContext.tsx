import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  computeBadges,
  getLevelInfo,
  type ActivityLogEntry,
  type AvatarBadge,
  type GameResult,
  type LearnerPreferences,
  type LearningGoal,
  type LocalDataSnapshot,
  type SavedSnippet,
  type TestResult,
  type UserProgress,
} from '../types';

export const LOCAL_STORAGE_KEY = 'codepath_local_state_v1';
const TOTAL_ROADMAP_TOPICS = 22;

const VALID_GOALS = new Set<LearningGoal>([
  'College Exam',
  'Placements',
  'AI & ML',
  'Web Dev',
  'Beginner',
]);

const VALID_AVATARS = new Set<AvatarBadge>([
  'terminal',
  'cpu',
  'code',
  'rocket',
  'shield',
  'compass',
]);

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(): string {
  const prev = new Date();
  prev.setDate(prev.getDate() - 1);
  const y = prev.getFullYear();
  const m = String(prev.getMonth() + 1).padStart(2, '0');
  const d = String(prev.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function nextStreak(currentStreak: number, lastActiveDate: string | null): {
  streak: number;
  date: string;
} {
  const today = getTodayDateString();
  if (lastActiveDate === today) {
    return { streak: Math.max(1, currentStreak), date: today };
  }
  if (lastActiveDate === getYesterdayDateString()) {
    return { streak: Math.max(1, currentStreak) + 1, date: today };
  }
  return { streak: 1, date: today };
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

interface RawStoredState {
  preferences: LearnerPreferences;
  completed_topics: number[];
  total_xp: number;
  daily_streak: number;
  last_active_date: string | null;
  quiz_attempts: number;
  best_quiz_score: number;
  code_runs_count: number;
  activity_log: ActivityLogEntry[];
  snippets: SavedSnippet[];
  gameResults: GameResult[];
  testResults: TestResult[];
}

function createDefaultState(): RawStoredState {
  const now = new Date().toISOString();
  return {
    preferences: {
      full_name: 'Python Learner',
      learning_goal: 'Placements',
      avatar_badge: 'terminal',
      created_at: now,
      updated_at: now,
    },
    completed_topics: [],
    total_xp: 0,
    daily_streak: 1,
    last_active_date: null,
    quiz_attempts: 0,
    best_quiz_score: 0,
    code_runs_count: 0,
    activity_log: [],
    snippets: [],
    gameResults: [],
    testResults: [],
  };
}

function sanitizeTopics(input: unknown): number[] {
  if (!Array.isArray(input)) return [];
  const valid = input
    .map((v) => Number(v))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_ROADMAP_TOPICS);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

function sanitizeState(raw: unknown): RawStoredState {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  // Support importing either our local format or legacy exported account backups
  const prefSource =
    (obj.preferences && typeof obj.preferences === 'object'
      ? obj.preferences
      : obj.user && typeof obj.user === 'object'
      ? obj.user
      : null) as Record<string, unknown> | null;

  const progressSource =
    (obj.progress && typeof obj.progress === 'object' ? obj.progress : obj) as Record<
      string,
      unknown
    >;

  const rawName = typeof prefSource?.full_name === 'string' ? prefSource.full_name.trim() : '';
  const rawGoal = prefSource?.learning_goal as LearningGoal;
  const rawAvatar = prefSource?.avatar_badge as AvatarBadge;

  const preferences: LearnerPreferences = {
    full_name: rawName.length >= 1 && rawName.length <= 80 ? rawName : base.preferences.full_name,
    learning_goal: VALID_GOALS.has(rawGoal) ? rawGoal : base.preferences.learning_goal,
    avatar_badge: VALID_AVATARS.has(rawAvatar) ? rawAvatar : base.preferences.avatar_badge,
    created_at:
      typeof prefSource?.created_at === 'string'
        ? prefSource.created_at
        : base.preferences.created_at,
    updated_at:
      typeof prefSource?.updated_at === 'string'
        ? prefSource.updated_at
        : base.preferences.updated_at,
  };

  const snippets: SavedSnippet[] = Array.isArray(obj.snippets)
    ? obj.snippets
        .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
        .slice(0, 100)
        .map((s) => ({
          snippet_id:
            typeof s.snippet_id === 'string' && s.snippet_id ? s.snippet_id : createId('snp'),
          title: typeof s.title === 'string' && s.title.trim() ? s.title.trim().slice(0, 120) : 'Untitled Snippet',
          code: typeof s.code === 'string' ? s.code.slice(0, 20000) : '',
          updated_at: typeof s.updated_at === 'string' ? s.updated_at : new Date().toISOString(),
        }))
    : [];

  const gameResults: GameResult[] = Array.isArray(obj.gameResults)
    ? obj.gameResults
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .slice(0, 50)
        .map((g) => ({
          result_id:
            typeof g.result_id === 'string' && g.result_id ? g.result_id : createId('gm'),
          game_name: typeof g.game_name === 'string' ? g.game_name.slice(0, 100) : 'Code Game',
          score: Math.max(0, Math.round(Number(g.score ?? 0))),
          max_score: Math.max(1, Math.round(Number(g.max_score ?? 1))),
          xp_earned: Math.max(0, Math.round(Number(g.xp_earned ?? 0))),
          completed_at:
            typeof g.completed_at === 'string' ? g.completed_at : new Date().toISOString(),
        }))
    : [];

  const testResults: TestResult[] = Array.isArray(obj.testResults)
    ? obj.testResults
        .filter((t): t is Record<string, unknown> => Boolean(t && typeof t === 'object'))
        .slice(0, 50)
        .map((t) => ({
          result_id:
            typeof t.result_id === 'string' && t.result_id ? t.result_id : createId('tst'),
          test_id: typeof t.test_id === 'string' ? t.test_id.slice(0, 80) : 'test',
          test_title: typeof t.test_title === 'string' ? t.test_title.slice(0, 120) : 'Coding Test',
          score_pct: Math.min(100, Math.max(0, Math.round(Number(t.score_pct ?? 0)))),
          passed_cases: Math.max(0, Math.round(Number(t.passed_cases ?? 0))),
          total_cases: Math.max(1, Math.round(Number(t.total_cases ?? 1))),
          time_taken_seconds: Math.max(0, Math.round(Number(t.time_taken_seconds ?? 0))),
          xp_earned: Math.max(0, Math.round(Number(t.xp_earned ?? 0))),
          submitted_codes_json:
            typeof t.submitted_codes_json === 'string' ? t.submitted_codes_json : '{}',
          completed_at:
            typeof t.completed_at === 'string' ? t.completed_at : new Date().toISOString(),
        }))
    : [];

  const activity_log: ActivityLogEntry[] = Array.isArray(progressSource.activity_log)
    ? progressSource.activity_log
        .filter((a): a is Record<string, unknown> => Boolean(a && typeof a === 'object'))
        .slice(0, 40)
        .map((a) => ({
          id: typeof a.id === 'string' && a.id ? a.id : createId('act'),
          action: typeof a.action === 'string' ? a.action.slice(0, 200) : 'Activity recorded',
          xpDelta: Math.max(0, Math.round(Number(a.xpDelta ?? 0))),
          timestamp: typeof a.timestamp === 'string' ? a.timestamp : new Date().toISOString(),
          category:
            a.category === 'lesson' ||
            a.category === 'code' ||
            a.category === 'game' ||
            a.category === 'quiz' ||
            a.category === 'preference'
              ? a.category
              : 'lesson',
        }))
    : [];

  return {
    preferences,
    completed_topics: sanitizeTopics(progressSource.completed_topics),
    total_xp: Math.max(0, Math.round(Number(progressSource.total_xp ?? 0))),
    daily_streak: Math.max(1, Math.round(Number(progressSource.daily_streak ?? 1))),
    last_active_date:
      typeof progressSource.last_active_date === 'string'
        ? progressSource.last_active_date
        : null,
    quiz_attempts: Math.max(0, Math.round(Number(progressSource.quiz_attempts ?? 0))),
    best_quiz_score: Math.min(
      100,
      Math.max(0, Math.round(Number(progressSource.best_quiz_score ?? 0)))
    ),
    code_runs_count: Math.max(0, Math.round(Number(progressSource.code_runs_count ?? 0))),
    activity_log,
    snippets,
    gameResults,
    testResults,
  };
}

function loadInitialState(): RawStoredState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return createDefaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

interface ProgressContextValue {
  data: LocalDataSnapshot;
  completeTopic: (topicId: number, topicTitle: string, xpReward: number) => void;
  recordCodeRun: (source: string) => void;
  recordQuizResult: (correctCount: number, totalCount: number) => void;
  recordGameResult: (
    gameName: string,
    score: number,
    maxScore: number,
    xpEarned: number
  ) => void;
  recordTestResult: (payload: {
    test_id: string;
    test_title: string;
    score_pct: number;
    passed_cases: number;
    total_cases: number;
    time_taken_seconds: number;
    xp_earned: number;
    submitted_codes: Record<string, string>;
  }) => void;
  saveSnippet: (title: string, code: string) => { ok: boolean; error?: string };
  deleteSnippet: (snippetId: string) => void;
  updatePreferences: (payload: {
    full_name?: string;
    learning_goal?: LearningGoal;
    avatar_badge?: AvatarBadge;
  }) => { ok: boolean; error?: string };
  exportBackup: () => Record<string, unknown>;
  importBackup: (payload: unknown) => { ok: boolean; error?: string };
  resetProgress: () => void;
  activeXp: number;
  activeStreak: number;
  activeLevelInfo: ReturnType<typeof getLevelInfo>;
  completedTopics: number[];
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [rawState, setRawState] = useState<RawStoredState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rawState));
    } catch {
      // Ignore storage quota or private browsing restrictions
    }
  }, [rawState]);

  const data = useMemo<LocalDataSnapshot>(() => {
    const levelInfo = getLevelInfo(rawState.total_xp);
    const earnedBadges = computeBadges({
      completedTopics: rawState.completed_topics,
      totalXp: rawState.total_xp,
      codeRunsCount: rawState.code_runs_count,
      bestQuizScore: rawState.best_quiz_score,
      snippetsCount: rawState.snippets.length,
      gamesCount: rawState.gameResults.length,
      testScores: rawState.testResults.map((t) => t.score_pct),
    });

    const progress: UserProgress = {
      completed_topics: rawState.completed_topics,
      total_xp: rawState.total_xp,
      current_level: levelInfo.level,
      level_title: levelInfo.title,
      daily_streak: rawState.daily_streak,
      last_active_date: rawState.last_active_date,
      quiz_attempts: rawState.quiz_attempts,
      best_quiz_score: rawState.best_quiz_score,
      learning_percentage: Math.round((rawState.completed_topics.length / TOTAL_ROADMAP_TOPICS) * 100),
      code_runs_count: rawState.code_runs_count,
      earned_badges: earnedBadges,
      activity_log: rawState.activity_log,
    };

    return {
      preferences: rawState.preferences,
      progress,
      snippets: rawState.snippets,
      gameResults: rawState.gameResults,
      testResults: rawState.testResults,
    };
  }, [rawState]);

  const completeTopic = useCallback((topicId: number, topicTitle: string, xpReward: number) => {
    setRawState((prev) => {
      if (prev.completed_topics.includes(topicId)) return prev;
      const s = nextStreak(prev.daily_streak, prev.last_active_date);
      const entry: ActivityLogEntry = {
        id: createId('act'),
        action: `Completed Topic ${topicId}: ${topicTitle}`,
        xpDelta: xpReward,
        timestamp: new Date().toISOString(),
        category: 'lesson',
      };
      return {
        ...prev,
        completed_topics: [...prev.completed_topics, topicId].sort((a, b) => a - b),
        total_xp: prev.total_xp + xpReward,
        daily_streak: s.streak,
        last_active_date: s.date,
        activity_log: [entry, ...prev.activity_log].slice(0, 40),
      };
    });
  }, []);

  const recordCodeRun = useCallback((source: string) => {
    setRawState((prev) => {
      const s = nextStreak(prev.daily_streak, prev.last_active_date);
      const entry: ActivityLogEntry = {
        id: createId('act'),
        action: `Executed Python code in ${source}`,
        xpDelta: 5,
        timestamp: new Date().toISOString(),
        category: 'code',
      };
      return {
        ...prev,
        code_runs_count: prev.code_runs_count + 1,
        total_xp: prev.total_xp + 5,
        daily_streak: s.streak,
        last_active_date: s.date,
        activity_log: [entry, ...prev.activity_log].slice(0, 40),
      };
    });
  }, []);

  const recordQuizResult = useCallback((correctCount: number, totalCount: number) => {
    const scorePct = Math.round((correctCount / Math.max(1, totalCount)) * 100);
    const xpEarned = Math.max(0, correctCount * 10);
    setRawState((prev) => {
      const s = nextStreak(prev.daily_streak, prev.last_active_date);
      const entry: ActivityLogEntry = {
        id: createId('act'),
        action: `Scored ${scorePct}% (${correctCount}/${totalCount}) in Practice Arena`,
        xpDelta: xpEarned,
        timestamp: new Date().toISOString(),
        category: 'quiz',
      };
      return {
        ...prev,
        quiz_attempts: prev.quiz_attempts + 1,
        best_quiz_score: Math.max(prev.best_quiz_score, scorePct),
        total_xp: prev.total_xp + xpEarned,
        daily_streak: s.streak,
        last_active_date: s.date,
        activity_log: [entry, ...prev.activity_log].slice(0, 40),
      };
    });
  }, []);

  const recordGameResult = useCallback(
    (gameName: string, score: number, maxScore: number, xpEarned: number) => {
      setRawState((prev) => {
        const s = nextStreak(prev.daily_streak, prev.last_active_date);
        const result: GameResult = {
          result_id: createId('gm'),
          game_name: gameName,
          score,
          max_score: maxScore,
          xp_earned: xpEarned,
          completed_at: new Date().toISOString(),
        };
        const entry: ActivityLogEntry = {
          id: createId('act'),
          action: `Scored ${score}/${maxScore} in ${gameName}`,
          xpDelta: xpEarned,
          timestamp: new Date().toISOString(),
          category: 'game',
        };
        return {
          ...prev,
          total_xp: prev.total_xp + xpEarned,
          daily_streak: s.streak,
          last_active_date: s.date,
          gameResults: [result, ...prev.gameResults].slice(0, 50),
          activity_log: [entry, ...prev.activity_log].slice(0, 40),
        };
      });
    },
    []
  );

  const recordTestResult = useCallback(
    (payload: {
      test_id: string;
      test_title: string;
      score_pct: number;
      passed_cases: number;
      total_cases: number;
      time_taken_seconds: number;
      xp_earned: number;
      submitted_codes: Record<string, string>;
    }) => {
      setRawState((prev) => {
        const s = nextStreak(prev.daily_streak, prev.last_active_date);
        const result: TestResult = {
          result_id: createId('tst'),
          test_id: payload.test_id,
          test_title: payload.test_title,
          score_pct: Math.min(100, Math.max(0, Math.round(payload.score_pct))),
          passed_cases: Math.max(0, Math.round(payload.passed_cases)),
          total_cases: Math.max(1, Math.round(payload.total_cases)),
          time_taken_seconds: Math.max(0, Math.round(payload.time_taken_seconds)),
          xp_earned: Math.max(0, Math.round(payload.xp_earned)),
          submitted_codes_json: JSON.stringify(payload.submitted_codes ?? {}),
          completed_at: new Date().toISOString(),
        };
        const entry: ActivityLogEntry = {
          id: createId('act'),
          action: `Completed ${payload.test_title}: ${result.score_pct}% (${result.passed_cases}/${result.total_cases} cases)`,
          xpDelta: result.xp_earned,
          timestamp: new Date().toISOString(),
          category: 'quiz',
        };
        return {
          ...prev,
          total_xp: prev.total_xp + result.xp_earned,
          daily_streak: s.streak,
          last_active_date: s.date,
          testResults: [result, ...prev.testResults].slice(0, 50),
          activity_log: [entry, ...prev.activity_log].slice(0, 40),
        };
      });
    },
    []
  );

  const saveSnippet = useCallback((title: string, code: string) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      return { ok: false, error: 'Please enter a title for your snippet.' };
    }
    const newSnippet: SavedSnippet = {
      snippet_id: createId('snp'),
      title: cleanTitle.slice(0, 120),
      code,
      updated_at: new Date().toISOString(),
    };
    setRawState((prev) => ({
      ...prev,
      snippets: [newSnippet, ...prev.snippets].slice(0, 100),
      activity_log: [
        {
          id: createId('act'),
          action: `Saved snippet: ${newSnippet.title}`,
          xpDelta: 0,
          timestamp: new Date().toISOString(),
          category: 'code' as const,
        },
        ...prev.activity_log,
      ].slice(0, 40),
    }));
    return { ok: true };
  }, []);

  const deleteSnippet = useCallback((snippetId: string) => {
    setRawState((prev) => ({
      ...prev,
      snippets: prev.snippets.filter((s) => s.snippet_id !== snippetId),
    }));
  }, []);

  const updatePreferences = useCallback(
    (payload: {
      full_name?: string;
      learning_goal?: LearningGoal;
      avatar_badge?: AvatarBadge;
    }) => {
      if (payload.full_name !== undefined) {
        const trimmed = payload.full_name.trim();
        if (trimmed.length < 1 || trimmed.length > 80) {
          return { ok: false, error: 'Display name must be between 1 and 80 characters.' };
        }
      }
      setRawState((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          full_name:
            payload.full_name !== undefined
              ? payload.full_name.trim()
              : prev.preferences.full_name,
          learning_goal:
            payload.learning_goal && VALID_GOALS.has(payload.learning_goal)
              ? payload.learning_goal
              : prev.preferences.learning_goal,
          avatar_badge:
            payload.avatar_badge && VALID_AVATARS.has(payload.avatar_badge)
              ? payload.avatar_badge
              : prev.preferences.avatar_badge,
          updated_at: new Date().toISOString(),
        },
      }));
      return { ok: true };
    },
    []
  );

  const exportBackup = useCallback((): Record<string, unknown> => {
    return {
      schemaVersion: 'codepath-local-v1',
      exportedAt: new Date().toISOString(),
      preferences: rawState.preferences,
      progress: data.progress,
      snippets: rawState.snippets,
      gameResults: rawState.gameResults,
      testResults: rawState.testResults,
    };
  }, [rawState, data.progress]);

  const importBackup = useCallback((payload: unknown): { ok: boolean; error?: string } => {
    if (!payload || typeof payload !== 'object') {
      return { ok: false, error: 'Invalid backup file format.' };
    }
    try {
      const next = sanitizeState(payload);
      setRawState(next);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not read progress backup JSON.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setRawState(fresh);
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeXp = rawState.total_xp;
  const activeStreak = rawState.daily_streak;
  const completedTopics = rawState.completed_topics;
  const activeLevelInfo = useMemo(() => getLevelInfo(activeXp), [activeXp]);

  const value: ProgressContextValue = {
    data,
    completeTopic,
    recordCodeRun,
    recordQuizResult,
    recordGameResult,
    recordTestResult,
    saveSnippet,
    deleteSnippet,
    updatePreferences,
    exportBackup,
    importBackup,
    resetProgress,
    activeXp,
    activeStreak,
    activeLevelInfo,
    completedTopics,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
