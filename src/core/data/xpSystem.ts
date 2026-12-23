import { UserProgress } from '../types/curriculum';

export interface XpRank {
  level: number;
  title: string;
  minXp: number;
  badgeColor: string;
}

export const XP_RANKS: XpRank[] = [
  { level: 1, title: 'Tân binh Pinyin', minXp: 0, badgeColor: 'bg-[#6B6259] text-white' },
  { level: 2, title: 'Phá băng Thanh điệu', minXp: 100, badgeColor: 'bg-[#0F9D7A] text-white' },
  { level: 3, title: 'Giao tiếp Đời sống', minXp: 300, badgeColor: 'bg-[#0284C7] text-white' },
  { level: 4, title: 'Thực chiến Phố phường', minXp: 600, badgeColor: 'bg-[#7C3AED] text-white' },
  { level: 5, title: 'Tinh thông HSK 1', minXp: 1000, badgeColor: 'bg-[#FF5A36] text-white' },
  { level: 6, title: 'Cao thủ Hán Ngữ', minXp: 1600, badgeColor: 'bg-[#D97706] text-white' }
];

export const STREAK_FREEZE_COST = 200;

export function getXpRankInfo(xp: number) {
  let currentRank = XP_RANKS[0];
  let nextRank: XpRank | null = XP_RANKS[1];

  for (let i = 0; i < XP_RANKS.length; i++) {
    if (xp >= XP_RANKS[i].minXp) {
      currentRank = XP_RANKS[i];
      nextRank = XP_RANKS[i + 1] ?? null;
    }
  }

  if (!nextRank) {
    return {
      currentRank,
      nextRank: null,
      progressPct: 100,
      xpToNext: 0
    };
  }

  const span = nextRank.minXp - currentRank.minXp;
  const gained = xp - currentRank.minXp;
  const progressPct = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  const xpToNext = Math.max(0, nextRank.minXp - xp);

  return { currentRank, nextRank, progressPct, xpToNext };
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function getUserBadges(progress: UserProgress): AchievementBadge[] {
  const completedCount = progress.completedLessonIds.length;
  const vocabCount = Object.keys(progress.srsCards).length;
  const stage2Done = ['lesson-4', 'lesson-5', 'lesson-6'].every((id) =>
    progress.completedLessonIds.includes(id)
  );

  return [
    {
      id: 'first-step',
      title: 'Khởi đầu suôn sẻ',
      description: 'Hoàn thành bài học đầu tiên',
      unlocked: completedCount >= 1
    },
    {
      id: 'vocab-20',
      title: 'Thợ săn Hán tự',
      description: 'Lưu 20+ từ vựng vào kho SRS',
      unlocked: vocabCount >= 20
    },
    {
      id: 'streak-3',
      title: 'Ngọn lửa bền bỉ',
      description: 'Đạt chuỗi học 3 ngày liên tiếp',
      unlocked: progress.streakDays >= 3
    },
    {
      id: 'street-pro',
      title: 'Vua trà sữa & Phố phường',
      description: 'Hoàn thành trọn Chặng 2 (Bài 4–6)',
      unlocked: stage2Done
    },
    {
      id: 'xp-500',
      title: 'Chiến binh 500 XP',
      description: 'Tích lũy từ 500 XP trở lên',
      unlocked: progress.xp >= 500
    },
    {
      id: 'hsk1-master',
      title: 'Tinh thông HSK 1',
      description: 'Hoàn thành tất cả 25 bài học',
      unlocked: completedCount >= 25
    }
  ];
}
