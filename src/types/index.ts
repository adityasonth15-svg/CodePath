export type LearningGoal =
  | 'College Exam'
  | 'Placements'
  | 'AI & ML'
  | 'Web Dev'
  | 'Beginner';

export type AvatarBadge =
  | 'terminal'
  | 'cpu'
  | 'code'
  | 'rocket'
  | 'shield'
  | 'compass';

export type NavSection =
  | 'dashboard'
  | 'roadmap'
  | 'visualizer'
  | 'playground'
  | 'cheatsheet'
  | 'games'
  | 'practice'
  | 'tests'
  | 'interview'
  | 'careers'
  | 'tutor'
  | 'progress'
  | 'profile';

export interface ActivityLogEntry {
  id: string;
  action: string;
  xpDelta: number;
  timestamp: string;
  category: 'lesson' | 'code' | 'game' | 'quiz' | 'preference';
}

export interface LearnerPreferences {
  full_name: string;
  learning_goal: LearningGoal;
  avatar_badge: AvatarBadge;
  created_at: string;
  updated_at: string;
}

export interface UserProgress {
  completed_topics: number[];
  total_xp: number;
  current_level: number;
  level_title: string;
  daily_streak: number;
  last_active_date: string | null;
  quiz_attempts: number;
  best_quiz_score: number;
  learning_percentage: number;
  code_runs_count: number;
  earned_badges: string[];
  activity_log: ActivityLogEntry[];
}

export interface SavedSnippet {
  snippet_id: string;
  title: string;
  code: string;
  updated_at: string;
}

export interface GameResult {
  result_id: string;
  game_name: string;
  score: number;
  max_score: number;
  xp_earned: number;
  completed_at: string;
}

export interface TestResult {
  result_id: string;
  test_id: string;
  test_title: string;
  score_pct: number;
  passed_cases: number;
  total_cases: number;
  time_taken_seconds: number;
  xp_earned: number;
  submitted_codes_json: string;
  completed_at: string;
}

export interface TestCaseEvalResult {
  id: string;
  isSample: boolean;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  passed: boolean;
  timedOut: boolean;
  error?: string;
  durationMs: number;
}

export interface CodeReviewAnalysis {
  verdict: string;
  correctness: string;
  timeComplexity: string;
  spaceComplexity: string;
  edgeCasesMissed: string[];
  pythonicImprovements: string[];
  improvedCode: string;
}

export interface LocalDataSnapshot {
  preferences: LearnerPreferences;
  progress: UserProgress;
  snippets: SavedSnippet[];
  gameResults: GameResult[];
  testResults: TestResult[];
}

export type TopicTier = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LessonExercise {
  prompt: string;
  codeTemplate: string;
  blankPlaceholder: string;
  acceptedAnswers: string[];
  hint: string;
  explanation: string;
}

export interface RoadmapTopic {
  id: number;
  title: string;
  tier: TopicTier;
  duration: string;
  xpReward: number;
  summary: string;
  keyTakeaways: string[];
  conceptMarkdown: string;
  syntaxExample: string;
  pitfalls: {
    title: string;
    wrongCode: string;
    rightCode: string;
    why: string;
  }[];
  exercise: LessonExercise;
  starterCode: string;
}

export interface TraceVariable {
  name: string;
  value: string;
  type: string;
  changed: boolean;
}

export interface TraceFrame {
  functionName: string;
  line: number;
  locals: TraceVariable[];
}

export interface TraceStep {
  stepNumber: number;
  line: number;
  prevLine: number | null;
  event: 'line' | 'call' | 'return' | 'exception';
  functionName: string;
  frames: TraceFrame[];
  stdout: string;
  returnValue?: string;
  exceptionText?: string;
  explanation: string;
}

export interface TraceResult {
  steps: TraceStep[];
  stdout: string;
  stderr: string;
  error?: string;
  truncated?: boolean;
}

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  durationMs: number;
  success: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  codeBlock?: string;
  isError?: boolean;
}

export interface DebugAnalysis {
  errorType: string;
  rootCause: string;
  beginnerHint: string;
  lineByLine: string[];
  fixedCode: string;
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  nextLevelXp: number;
  progressPct: number;
} {
  const titles = [
    'Python Novice',
    'Python Explorer',
    'Code Apprentice',
    'Logic Ninja',
    'Syntax Master',
    'Python Architect',
  ];
  const level = Math.floor(Math.max(0, xp) / 200) + 1;
  const title = titles[Math.min(level - 1, titles.length - 1)];
  const currentLevelFloor = (level - 1) * 200;
  const nextLevelXp = level * 200;
  const progressPct = Math.min(100, Math.round(((xp - currentLevelFloor) / 200) * 100));
  return { level, title, nextLevelXp, progressPct };
}

export function computeBadges(params: {
  completedTopics: number[];
  totalXp: number;
  codeRunsCount: number;
  bestQuizScore: number;
  snippetsCount: number;
  gamesCount: number;
  testScores?: number[];
}): string[] {
  const badges: string[] = [];
  const beginnerCount = params.completedTopics.filter((id) => id >= 1 && id <= 10).length;
  const intermediateCount = params.completedTopics.filter((id) => id >= 11 && id <= 16).length;
  const scores = params.testScores ?? [];

  if (params.codeRunsCount >= 1) badges.push('first_run');
  if (params.completedTopics.length >= 1) badges.push('roadmap_starter');
  if (beginnerCount >= 4) badges.push('beginner_finisher');
  if (intermediateCount >= 3) badges.push('intermediate_master');
  if (params.completedTopics.length >= 22) badges.push('python_graduate');
  if (params.bestQuizScore >= 80) badges.push('quiz_ace');
  if (params.gamesCount >= 1) badges.push('game_champion');
  if (params.snippetsCount >= 1) badges.push('snippet_keeper');
  if (scores.some((s) => s > 80)) badges.push('speed_coder');
  if (scores.some((s) => s === 100)) badges.push('perfect_test');
  if (params.totalXp >= 500) badges.push('xp_500');
  if (params.totalXp >= 1000) badges.push('xp_1000');

  return badges;
}
