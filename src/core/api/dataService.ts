import { LESSONS, STAGES, VOCAB_BANK } from '../data/curriculum';
import { isSupabaseConfigured, supabase } from './supabase';
import { HskLevel, LearningGoalId, Lesson, SrsCardState, Stage, UserProgress, VocabItem } from '../types/curriculum';

export interface CurriculumBundle {
  stages: Stage[];
  lessons: Lesson[];
  vocabBank: Record<string, VocabItem>;
  source: 'local' | 'supabase';
}

export async function fetchCurriculum(): Promise<CurriculumBundle> {
  if (!isSupabaseConfigured || !supabase) {
    return { stages: STAGES, lessons: LESSONS, vocabBank: VOCAB_BANK, source: 'local' };
  }

  try {
    const [stagesRes, vocabRes, lessonsRes] = await Promise.all([
      supabase.from('stages').select('*').order('sort_order', { ascending: true }),
      supabase.from('vocab_items').select('*'),
      supabase.from('lessons').select('*').order('sort_order', { ascending: true })
    ]);

    if (
      stagesRes.error ||
      vocabRes.error ||
      lessonsRes.error ||
      !stagesRes.data?.length ||
      !lessonsRes.data?.length
    ) {
      return { stages: STAGES, lessons: LESSONS, vocabBank: VOCAB_BANK, source: 'local' };
    }

    const stages: Stage[] = stagesRes.data.map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: row.subtitle,
      badgeColor: row.badge_color,
      accentBg: row.accent_bg,
      description: row.description
    }));

    const vocabBank: Record<string, VocabItem> = {};
    for (const row of vocabRes.data ?? []) {
      vocabBank[row.id] = {
        id: row.id,
        hanzi: row.hanzi,
        pinyin: row.pinyin,
        hanViet: row.han_viet,
        meaning: row.meaning,
        tonePattern: row.tone_pattern ?? [],
        radicals: row.radicals ?? [],
        memoryTip: row.memory_tip,
        exampleSentence: row.example_sentence
      };
    }

    const lessons: Lesson[] = lessonsRes.data.map((row) => ({
      id: row.id,
      stageId: row.stage_id,
      order: row.sort_order,
      title: row.title,
      subtitle: row.subtitle,
      durationMinutes: row.duration_minutes,
      xpReward: row.xp_reward,
      icon: row.icon,
      situationTitle: row.situation_title,
      situationContext: row.situation_context,
      dialogue: row.dialogue ?? [],
      vocabIds: row.vocab_ids ?? [],
      writeTargetHanzi: row.write_target_hanzi ?? [],
      quizzes: row.quizzes ?? []
    }));

    return { stages, lessons, vocabBank, source: 'supabase' };
  } catch {
    return { stages: STAGES, lessons: LESSONS, vocabBank: VOCAB_BANK, source: 'local' };
  }
}

export async function loadCloudProgress(
  userId: string,
  localFallback: UserProgress
): Promise<UserProgress> {
  if (!supabase) return localFallback;

  try {
    const [profileRes, lessonsRes, srsRes] = await Promise.all([
      supabase.from('user_profiles').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('user_lesson_progress').select('lesson_id').eq('user_id', userId),
      supabase.from('user_srs_cards').select('*').eq('user_id', userId)
    ]);

    const cloudLessons = (lessonsRes.data ?? []).map((r) => r.lesson_id as string);
    const mergedLessons = Array.from(
      new Set([...localFallback.completedLessonIds, ...cloudLessons])
    );

    const mergedSrs: Record<string, SrsCardState> = { ...localFallback.srsCards };
    for (const row of srsRes.data ?? []) {
      const existing = mergedSrs[row.vocab_id];
      if (!existing || row.last_reviewed_at > existing.lastReviewedAt) {
        mergedSrs[row.vocab_id] = {
          vocabId: row.vocab_id,
          box: row.box,
          nextReviewAt: Number(row.next_review_at),
          lastReviewedAt: Number(row.last_reviewed_at),
          correctCount: row.correct_count
        };
      }
    }

    const p = profileRes.data;
    if (!p) {
      return {
        ...localFallback,
        completedLessonIds: mergedLessons,
        srsCards: mergedSrs
      };
    }

    return {
      onboarded: p.onboarded || localFallback.onboarded,
      targetHskLevel: ((p.target_hsk_level as HskLevel) || localFallback.targetHskLevel || 1),
      learningGoal: ((p.learning_goal as LearningGoalId) || localFallback.learningGoal || 'daily'),
      dailyGoalMinutes: (p.daily_goal_minutes as 5 | 10 | 15) || localFallback.dailyGoalMinutes,
      showPinyin: p.show_pinyin ?? localFallback.showPinyin,
      xp: Math.max(p.xp ?? 0, localFallback.xp),
      spentXp: Math.max(p.spent_xp ?? 0, localFallback.spentXp ?? 0),
      streakFreezes: Math.max(p.streak_freezes ?? 0, localFallback.streakFreezes ?? 0),
      streakDays: Math.max(p.streak_days ?? 0, localFallback.streakDays),
      lastActiveDate: p.last_active_date || localFallback.lastActiveDate,
      todayMinutes: Math.max(p.today_minutes ?? 0, localFallback.todayMinutes),
      completedLessonIds: mergedLessons,
      srsCards: mergedSrs
    };
  } catch {
    return localFallback;
  }
}

export interface AuthUserMeta {
  id: string;
  email: string | null;
  displayName: string | null;
  avatarUrl: string | null;
}

export async function signInWithGoogle(): Promise<{ error: string | null }> {
  if (!supabase) {
    return { error: 'Chưa cấu hình Supabase.' };
  }
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
  return { error: error ? error.message : null };
}

export async function syncCloudProgress(
  userId: string,
  progress: UserProgress,
  meta?: Partial<AuthUserMeta>
): Promise<void> {
  if (!supabase) return;

  try {
    await supabase.from('user_profiles').upsert({
      user_id: userId,
      ...(meta?.email ? { email: meta.email } : {}),
      ...(meta?.displayName ? { display_name: meta.displayName } : {}),
      ...(meta?.avatarUrl ? { avatar_url: meta.avatarUrl } : {}),
      onboarded: progress.onboarded,
      target_hsk_level: progress.targetHskLevel,
      learning_goal: progress.learningGoal,
      daily_goal_minutes: progress.dailyGoalMinutes,
      show_pinyin: progress.showPinyin,
      xp: progress.xp,
      spent_xp: progress.spentXp,
      streak_freezes: progress.streakFreezes,
      streak_days: progress.streakDays,
      last_active_date: progress.lastActiveDate,
      today_minutes: progress.todayMinutes,
      updated_at: new Date().toISOString()
    });

    if (progress.completedLessonIds.length > 0) {
      await supabase.from('user_lesson_progress').upsert(
        progress.completedLessonIds.map((lessonId) => ({
          user_id: userId,
          lesson_id: lessonId
        }))
      );
    }

    const srsList = Object.values(progress.srsCards);
    if (srsList.length > 0) {
      await supabase.from('user_srs_cards').upsert(
        srsList.map((card) => ({
          user_id: userId,
          vocab_id: card.vocabId,
          box: card.box,
          next_review_at: card.nextReviewAt,
          last_reviewed_at: card.lastReviewedAt,
          correct_count: card.correctCount
        }))
      );
    }
  } catch {
    // Keep silent on offline/network errors; localStorage retains progress
  }
}

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  xp: number;
  streakDays: number;
  targetHskLevel: number;
}

export async function fetchLeaderboard(limit = 10): Promise<LeaderboardEntry[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  try {
    const { data, error } = await supabase.rpc('get_leaderboard', { limit_count: limit });
    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      userId: row.user_id as string,
      displayName: (row.display_name as string) || 'Người học HánNgữGo',
      avatarUrl: (row.avatar_url as string | null) ?? null,
      xp: Number(row.xp ?? 0),
      streakDays: Number(row.streak_days ?? 0),
      targetHskLevel: Number(row.target_hsk_level ?? 1)
    }));
  } catch {
    return [];
  }
}
