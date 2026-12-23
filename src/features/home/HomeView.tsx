import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Compass,
  Flame,
  Layers,
  Map,
  PenTool,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  User as UserIcon,
  Volume2
} from 'lucide-react';
import { AuthUserMeta } from '../../core/api/dataService';
import { GoalIcon } from '../../core/components/GoalIcon';
import { getHskTrack, getLearningGoal } from '../../core/data/hskTracks';
import { getXpRankInfo } from '../../core/data/xpSystem';
import { Lesson, Stage, UserProgress, VocabItem } from '../../core/types/curriculum';
import { speakChinese } from '../../core/utils/speech';
import { getDueSrsVocabIds } from '../../core/utils/srs';

export type AppTab = 'home' | 'learn' | 'review' | 'hanzi' | 'awards' | 'profile';

interface HomeViewProps {
  authUser: AuthUserMeta | null;
  stages: Stage[];
  lessons: Lesson[];
  vocabBank: Record<string, VocabItem>;
  progress: UserProgress;
  onNavigate: (tab: AppTab) => void;
  onStartLesson: (lesson: Lesson) => void;
  onOpenToneGuide: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  authUser,
  stages,
  lessons,
  vocabBank,
  progress,
  onNavigate,
  onStartLesson,
  onOpenToneGuide
}) => {
  const vocabList = useMemo(() => Object.values(vocabBank), [vocabBank]);
  const [phraseIndex, setPhraseIndex] = useState<number>(() => {
    const day = new Date().getDate();
    return vocabList.length > 0 ? day % vocabList.length : 0;
  });

  const dailyVocab = vocabList[phraseIndex % Math.max(1, vocabList.length)];
  const dueCount = getDueSrsVocabIds(progress.srsCards).length;
  const learnedCount = Object.keys(progress.srsCards).length;
  const completedCount = progress.completedLessonIds.length;
  const goalPct = Math.min(100, Math.round((progress.todayMinutes / progress.dailyGoalMinutes) * 100));

  const nextLesson =
    lessons.find((l) => !progress.completedLessonIds.includes(l.id)) || lessons[lessons.length - 1];

  const hskTrack = getHskTrack(progress.targetHskLevel);
  const goalInfo = getLearningGoal(progress.learningGoal);
  const rankInfo = getXpRankInfo(progress.xp);
  const firstName = authUser?.displayName?.split(' ').slice(-1)[0] || 'bạn';

  return (
    <div className="space-y-6 pb-8 animate-pop">
      {/* 1. Action-First Hero Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF6B4A] via-[#FF5A36] to-[#E63E21] text-white p-5 sm:p-7 shadow-lg shadow-[#FF5A36]/20 border-b-4 border-[#C83214]">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-6 bottom-2 font-hanzi text-8xl font-black text-white/10 select-none pointer-events-none">
          汉
        </div>

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[11px] font-bold backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Mục tiêu {hskTrack.name}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/18 text-[11px] font-bold">
                <GoalIcon goalId={goalInfo.id} className="w-3.5 h-3.5" />
                {goalInfo.label}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Chào {firstName}, hôm nay học 4 phút nhé!
            </h1>
            <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
              {goalInfo.motivation}
            </p>

            {/* Daily goal bar */}
            <div className="pt-1.5 max-w-sm">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5 text-white/95">
                <span>
                  Mục tiêu ngày: {progress.todayMinutes}/{progress.dailyGoalMinutes} phút
                </span>
                <span>{goalPct}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-black/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#FFB800] transition-all duration-500"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            {nextLesson && (
              <button
                type="button"
                onClick={() => onStartLesson(nextLesson)}
                className="min-h-[48px] px-5 py-3.5 rounded-2xl bg-white text-[#E63E21] hover:bg-[#FFFDF9] font-extrabold text-sm shadow-md border-b-4 border-[#F1D5CE] active:translate-y-0.5 flex items-center justify-center gap-2 transition"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                {completedCount === 0
                  ? `Bắt đầu Bài ${nextLesson.order}`
                  : `Học tiếp Bài ${nextLesson.order}`}
              </button>
            )}
            <button
              type="button"
              onClick={onOpenToneGuide}
              className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-white/18 hover:bg-white/25 text-white font-bold text-xs flex items-center justify-center gap-2 backdrop-blur-xs transition"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              Bảng 4 Thanh điệu
            </button>
          </div>
        </div>
      </section>

      {/* 2. Tactile Bento Navigation Hub */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#FF5A36]" aria-hidden="true" />
            Khu vực học tập
          </h2>
          <span className="text-xs font-semibold text-[#6B6259]">Chạm để mở nhanh</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="group text-left rounded-3xl bg-white border-[#EFE9E0] hover:border-[#FF5A36] p-4 shadow-xs tactile-card flex flex-col justify-between gap-4 min-h-[132px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-2xl bg-[#FF5A36]/12 text-[#FF5A36] flex items-center justify-center">
                <Map className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#5C534A]">
                {completedCount}/{lessons.length} bài
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#FF5A36] transition flex items-center justify-between">
                Lộ trình học
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </h3>
              <p className="text-xs text-[#6B6259] mt-1">
                {stages.length} chặng giao tiếp thực tế
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('review')}
            className="group text-left rounded-3xl bg-white border-[#EFE9E0] hover:border-[#0F9D7A] p-4 shadow-xs tactile-card flex flex-col justify-between gap-4 min-h-[132px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-2xl bg-[#0F9D7A]/12 text-[#0F9D7A] flex items-center justify-center">
                <Brain className="w-5 h-5" aria-hidden="true" />
              </div>
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                  dueCount > 0
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
                }`}
              >
                {dueCount > 0 ? `${dueCount} từ cần ôn` : `${learnedCount} từ đã lưu`}
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#0F9D7A] transition flex items-center justify-between">
                Ôn tập &amp; Game 60s
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </h3>
              <p className="text-xs text-[#6B6259] mt-1">
                Flashcard SRS &amp; ghép cặp phản xạ
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('hanzi')}
            className="group text-left rounded-3xl bg-white border-[#EFE9E0] hover:border-[#7C3AED] p-4 shadow-xs tactile-card flex flex-col justify-between gap-4 min-h-[132px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-2xl bg-[#7C3AED]/12 text-[#7C3AED] flex items-center justify-center">
                <PenTool className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#5C534A]">
                {vocabList.length} từ mẫu
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#7C3AED] transition flex items-center justify-between">
                Luyện viết Hán tự
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </h3>
              <p className="text-xs text-[#6B6259] mt-1">
                Thứ tự nét động &amp; chiết tự bộ thủ
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="group text-left rounded-3xl bg-white border-[#EFE9E0] hover:border-[#D97706] p-4 shadow-xs tactile-card flex flex-col justify-between gap-4 min-h-[132px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-11 h-11 rounded-2xl bg-[#FFB800]/18 text-[#B45309] flex items-center justify-center">
                <UserIcon className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFB800]/15 text-[#92400E]">
                {progress.xp} XP
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#D97706] transition flex items-center justify-between">
                Hồ sơ &amp; HSK 1–6
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-0.5 transition" aria-hidden="true" />
              </h3>
              <p className="text-xs text-[#6B6259] mt-1">
                Cài đặt cấp HSK, Pinyin &amp; Google
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 3. Daily Phrase + HSK Milestones (Compact 2-Column Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Daily Phrase Card */}
        {dailyVocab && (
          <section className="lg:col-span-2 rounded-3xl bg-white border-2 border-[#EFE9E0] p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F9D7A] bg-[#0F9D7A]/10 px-2.5 py-1 rounded-full">
                Mẫu từ hôm nay
              </span>
              <button
                type="button"
                onClick={() => setPhraseIndex((i) => (i + 1) % vocabList.length)}
                className="min-h-[36px] px-2.5 py-1 rounded-xl inline-flex items-center gap-1.5 text-xs font-bold text-[#5C534A] hover:bg-[#FAF6F0] transition"
                title="Đổi từ khác"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Đổi từ
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-hanzi text-4xl font-black text-[#1E1B18]">
                  {dailyVocab.hanzi}
                </div>
                {progress.showPinyin && (
                  <div className="text-sm font-bold text-[#FF5A36] mt-1">{dailyVocab.pinyin}</div>
                )}
                <div className="text-base font-extrabold text-[#1E1B18] mt-0.5">
                  {dailyVocab.meaning}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakChinese(dailyVocab.hanzi, 0.85)}
                className="w-12 h-12 rounded-2xl bg-[#FF5A36]/12 hover:bg-[#FF5A36]/20 text-[#FF5A36] flex items-center justify-center shrink-0 transition"
                aria-label="Nghe phát âm mẫu từ hôm nay"
              >
                <Volume2 className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#FAF6F0] p-3.5 space-y-1">
              <div className="text-[11px] font-extrabold text-[#92400E]">
                Hán-Việt: {dailyVocab.hanViet}
              </div>
              <p className="text-xs text-[#5C534A] leading-relaxed">{dailyVocab.memoryTip}</p>
            </div>
          </section>
        )}

        {/* HSK Milestones & App Summary */}
        <section className="lg:col-span-3 rounded-3xl bg-white border-2 border-[#EFE9E0] p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-[#1E1B18] flex items-center gap-2">
              <Target className="w-5 h-5 text-[#FF5A36]" aria-hidden="true" />
              Cột mốc {hskTrack.name} ({hskTrack.vocabTarget})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="text-xs font-bold text-[#FF5A36] hover:underline"
            >
              Đổi cấp HSK →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {hskTrack.milestones.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#FAF6F0] px-3.5 py-3 flex items-start gap-2.5 text-xs font-semibold text-[#1E1B18]"
              >
                <span className="w-6 h-6 rounded-full bg-[#FF5A36]/15 text-[#FF5A36] font-black text-[11px] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{m}</span>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#EFE9E0] p-3 text-center">
              <BookOpen className="w-4 h-4 text-[#FF5A36] mx-auto mb-1" aria-hidden="true" />
              <div className="text-xs font-extrabold text-[#1E1B18]">Hán-Việt</div>
              <div className="text-[11px] text-[#6B6259]">Nhớ nghĩa nhanh</div>
            </div>
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#EFE9E0] p-3 text-center">
              <Flame className="w-4 h-4 text-[#0F9D7A] mx-auto mb-1" aria-hidden="true" />
              <div className="text-xs font-extrabold text-[#1E1B18]">6 bước học</div>
              <div className="text-[11px] text-[#6B6259]">Nghe Nói Đọc Viết</div>
            </div>
            <div className="rounded-2xl bg-[#FFFDF9] border border-[#EFE9E0] p-3 text-center">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED] mx-auto mb-1" aria-hidden="true" />
              <div className="text-xs font-extrabold text-[#1E1B18]">Google Sync</div>
              <div className="text-[11px] text-[#6B6259]">Lưu trên Supabase</div>
            </div>
          </div>

          {/* Quick stage progress + XP Rank (links to Awards) */}
          <button
            type="button"
            onClick={() => onNavigate('awards')}
            className="w-full rounded-2xl bg-[#FAF6F0] hover:bg-[#F3ECE0] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-left transition"
          >
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${rankInfo.currentRank.badgeColor}`}
              >
                Lv.{rankInfo.currentRank.level}
              </span>
              <span className="font-extrabold text-[#1E1B18]">{rankInfo.currentRank.title}</span>
            </div>
            <span className="font-bold text-[#FF5A36]">
              {rankInfo.nextRank
                ? `Còn ${rankInfo.xpToNext} XP lên cấp →`
                : 'Xem Thành tích & Xếp hạng →'}
            </span>
          </button>

          <div className="flex items-center justify-between pt-1 text-xs text-[#6B6259]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Layers className="w-4 h-4 text-[#0F9D7A]" aria-hidden="true" />
              {stages.length} chặng • {lessons.length} bài • {vocabList.length} từ vựng
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#D97706]">
              <Award className="w-4 h-4" aria-hidden="true" />
              {completedCount} bài xong
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
