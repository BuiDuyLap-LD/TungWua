export interface RadicalPart {
  char: string;
  name: string;
  meaning: string;
}

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  tonePattern: number[]; // e.g., [3, 3] or [2, 1]
  radicals: RadicalPart[];
  memoryTip: string;
  exampleSentence: {
    hanzi: string;
    pinyin: string;
    meaning: string;
  };
}

export interface DialogueLine {
  speaker: 'A' | 'B';
  speakerName: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface QuizQuestion {
  id: string;
  type: 'listen_choose' | 'meaning_choose' | 'sentence_build';
  prompt: string;
  audioText?: string;
  options?: string[];
  correctAnswer: string;
  tiles?: string[];
  explanation: string;
}

export interface Lesson {
  id: string;
  stageId: number;
  order: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  xpReward: number;
  icon: string;
  situationTitle: string;
  situationContext: string;
  dialogue: DialogueLine[];
  vocabIds: string[];
  writeTargetHanzi: string[]; // 1-2 key characters to practice writing
  quizzes: QuizQuestion[];
}

export interface Stage {
  id: number;
  title: string;
  subtitle: string;
  badgeColor: string;
  accentBg: string;
  description: string;
}

export interface SrsCardState {
  vocabId: string;
  box: number; // 1 to 5
  nextReviewAt: number; // timestamp
  lastReviewedAt: number;
  correctCount: number;
}

export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type LearningGoalId = 'daily' | 'work' | 'travel' | 'exam';

export interface UserProgress {
  onboarded: boolean;
  targetHskLevel: HskLevel;
  learningGoal: LearningGoalId;
  dailyGoalMinutes: 5 | 10 | 15;
  showPinyin: boolean;
  xp: number;
  spentXp: number;
  streakFreezes: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  todayMinutes: number;
  completedLessonIds: string[];
  srsCards: Record<string, SrsCardState>;
}
