import { SrsCardState, UserProgress } from '../types/curriculum';

const STORAGE_PREFIX = 'hanngugo_progress_v1';

function getStorageKey(userId?: string | null): string {
  return userId ? `${STORAGE_PREFIX}_${userId}` : `${STORAGE_PREFIX}_guest`;
}

// Interval in hours for each SRS box (1 -> 5)
const BOX_INTERVAL_HOURS: Record<number, number> = {
  1: 4,
  2: 24,
  3: 72,
  4: 168,
  5: 360
};

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultProgress(): UserProgress {
  return {
    onboarded: false,
    targetHskLevel: 1,
    learningGoal: 'daily',
    dailyGoalMinutes: 10,
    showPinyin: true,
    xp: 0,
    spentXp: 0,
    streakFreezes: 0,
    streakDays: 0,
    lastActiveDate: '',
    todayMinutes: 0,
    completedLessonIds: [],
    srsCards: {}
  };
}

export function loadProgress(userId?: string | null): UserProgress {
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as UserProgress;
    const today = getTodayDateString();

    // Reset daily minutes if it's a new day; auto-use 1 Streak Freeze if missed exactly 1 day
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const last = new Date(parsed.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
      let nextStreak = parsed.streakDays ?? 0;
      let nextFreezes = parsed.streakFreezes ?? 0;

      if (diffDays === 2 && nextFreezes > 0 && nextStreak > 0) {
        nextFreezes -= 1;
      } else if (diffDays > 1) {
        nextStreak = 0;
      }

      return {
        ...getDefaultProgress(),
        ...parsed,
        todayMinutes: 0,
        streakDays: nextStreak,
        streakFreezes: nextFreezes
      };
    }

    return { ...getDefaultProgress(), ...parsed };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress, userId?: string | null): void {
  try {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgress(userId?: string | null): UserProgress {
  const fresh = getDefaultProgress();
  saveProgress(fresh, userId);
  return fresh;
}

export function updateSrsCard(
  cards: Record<string, SrsCardState>,
  vocabId: string,
  remembered: boolean
): Record<string, SrsCardState> {
  const now = Date.now();
  const existing = cards[vocabId];
  const currentBox = existing ? existing.box : 1;
  const nextBox = remembered ? Math.min(5, currentBox + 1) : 1;
  const hours = BOX_INTERVAL_HOURS[nextBox] ?? 4;

  return {
    ...cards,
    [vocabId]: {
      vocabId,
      box: nextBox,
      lastReviewedAt: now,
      nextReviewAt: now + hours * 60 * 60 * 1000,
      correctCount: (existing?.correctCount ?? 0) + (remembered ? 1 : 0)
    }
  };
}

export function getDueSrsVocabIds(cards: Record<string, SrsCardState>): string[] {
  const now = Date.now();
  return Object.values(cards)
    .filter((c) => c.nextReviewAt <= now)
    .sort((a, b) => a.nextReviewAt - b.nextReviewAt)
    .map((c) => c.vocabId);
}
