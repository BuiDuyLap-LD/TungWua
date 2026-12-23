import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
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
import { getHskTrack, getLearningGoal } from '../../core/data/hskTracks';
import { Lesson, Stage, UserProgress, VocabItem } from '../../core/types/curriculum';
import { speakChinese } from '../../core/utils/speech';
import { getDueSrsVocabIds } from '../../core/utils/srs';

export type AppTab = 'home' | 'learn' | 'review' | 'hanzi' | 'profile';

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
  const firstName = authUser?.displayName?.split(' ').slice(-1)[0] || 'bạn';

  return (
    <div className="space-y-6 pb-8 animate-pop">
      {/* 1. Hero Welcome & Quick Resume */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF6B4A] via-[#FF5A36] to-[#E63E21] text-white p-5 sm:p-7 shadow-lg shadow-[#FF5A36]/20">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-6 bottom-2 font-hanzi text-8xl font-black text-white/10 select-none pointer-events-none">
          汉
        </div>

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/18 text-[11px] font-bold backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5" />
                HánNgữGo • Mục tiêu {hskTrack.name}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/15 text-[11px] font-bold">
                {goalInfo.icon} {goalInfo.label}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Chào {firstName}, hôm nay học 4 phút nhé!
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              {goalInfo.motivation} Trọng tâm {hskTrack.name}: {hskTrack.outcome}
            </p>

            {/* Daily goal bar */}
            <div className="pt-2 max-w-sm">
              <div className="flex items-center justify-between text-[11px] font-bold mb-1 text-white/90">
                <span>Mục tiêu hôm nay: {progress.todayMinutes}/{progress.dailyGoalMinutes} phút</span>
                <span>{goalPct}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/20 overflow-hidden">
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
                className="px-5 py-3.5 rounded-2xl bg-white text-[#E63E21] hover:bg-[#FFFDF9] font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition active:scale-[0.99]"
              >
                <Play className="w-4 h-4 fill-current" />
                {completedCount === 0
                  ? `Bắt đầu Bài ${nextLesson.order}`
                  : `Tiếp tục: Bài ${nextLesson.order}`}
              </button>
            )}
            <button
              type="button"
              onClick={onOpenToneGuide}
              className="px-4 py-2.5 rounded-2xl bg-white/18 hover:bg-white/25 text-white font-bold text-xs flex items-center justify-center gap-2 backdrop-blur-xs transition"
            >
              <Volume2 className="w-4 h-4" />
              Bảng 4 Thanh điệu
            </button>
          </div>
        </div>
      </section>

      {/* HSK Milestones Motivation Strip */}
      <section className="rounded-3xl bg-white border border-[#EFE9E0] p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#FF5A36]" />
            <h2 className="text-sm font-extrabold text-[#1E1B18]">
              Cột mốc chinh phục {hskTrack.name} ({hskTrack.vocabTarget})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="text-xs font-bold text-[#FF5A36] hover:underline"
          >
            Đổi cấp HSK / Mục tiêu
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {hskTrack.milestones.map((m, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#FAF6F0] px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-[#1E1B18]"
            >
              <span className="w-6 h-6 rounded-full bg-[#FF5A36]/15 text-[#FF5A36] font-black text-[11px] flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span>{m}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Quick Navigation Hub (Links to all sections) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#FF5A36]" />
            Khu vực học tập
          </h2>
          <span className="text-xs font-semibold text-[#6E655C]">Chọn tính năng bạn muốn mở</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Card: Lộ trình */}
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="group text-left rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#FF5A36] p-4 shadow-xs transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-[#FF5A36]/12 text-[#FF5A36] flex items-center justify-center">
                <Map className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF6F0] text-[#5C534A]">
                {completedCount}/{lessons.length} bài
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#FF5A36] transition flex items-center justify-between">
                Lộ trình học
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition" />
              </h3>
              <p className="text-xs text-[#6E655C] mt-1">
                {stages.length} chặng từ Pinyin đến giao tiếp đời sống
              </p>
            </div>
          </button>

          {/* Card: Ôn tập SRS */}
          <button
            type="button"
            onClick={() => onNavigate('review')}
            className="group text-left rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#0F9D7A] p-4 shadow-xs transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-[#0F9D7A]/12 text-[#0F9D7A] flex items-center justify-center">
                <Brain className="w-5 h-5" />
              </div>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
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
                Ôn tập SRS
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition" />
              </h3>
              <p className="text-xs text-[#6E655C] mt-1">
                Flashcard thông minh nhắc ôn đúng lúc sắp quên
              </p>
            </div>
          </button>

          {/* Card: Luyện viết */}
          <button
            type="button"
            onClick={() => onNavigate('hanzi')}
            className="group text-left rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#7C3AED] p-4 shadow-xs transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-[#7C3AED]/12 text-[#7C3AED] flex items-center justify-center">
                <PenTool className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF6F0] text-[#5C534A]">
                {vocabList.length} từ mẫu
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#7C3AED] transition flex items-center justify-between">
                Luyện viết Hán tự
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition" />
              </h3>
              <p className="text-xs text-[#6E655C] mt-1">
                Tập viết trên ô Mễ tự cách &amp; xem chiết tự bộ thủ
              </p>
            </div>
          </button>

          {/* Card: Hồ sơ */}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="group text-left rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#D97706] p-4 shadow-xs transition flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-[#FFB800]/18 text-[#B45309] flex items-center justify-center">
                <UserIcon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFB800]/15 text-[#B45309]">
                {progress.xp} XP
              </span>
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#1E1B18] group-hover:text-[#D97706] transition flex items-center justify-between">
                Hồ sơ &amp; Cài đặt
                <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition" />
              </h3>
              <p className="text-xs text-[#6E655C] mt-1">
                Quản lý tài khoản Google, mục tiêu ngày &amp; Pinyin
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 3. Daily Phrase Spotlight + App Info */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Daily Phrase Card */}
        {dailyVocab && (
          <section className="lg:col-span-2 rounded-3xl bg-white border border-[#EFE9E0] p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F9D7A] bg-[#0F9D7A]/10 px-2.5 py-1 rounded-full">
                Mẫu từ hôm nay
              </span>
              <button
                type="button"
                onClick={() => setPhraseIndex((i) => (i + 1) % vocabList.length)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#6E655C] hover:text-[#1E1B18] transition"
                title="Đổi từ khác"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Đổi từ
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
                title="Nghe phát âm"
              >
                <Volume2 className="w-6 h-6" />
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

        {/* About App & Content Overview */}
        <section className="lg:col-span-3 rounded-3xl bg-white border border-[#EFE9E0] p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-[#1E1B18] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#FF5A36]" />
              Về ứng dụng &amp; Nội dung học
            </h2>
            <span className="text-[11px] font-bold text-[#6E655C]">Phiên bản PWA 1.0</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-[#FAF6F0] p-3">
              <BookOpen className="w-4 h-4 text-[#FF5A36] mb-1.5" />
              <div className="text-xs font-extrabold text-[#1E1B18]">Cầu nối Hán-Việt</div>
              <p className="text-[11px] text-[#5C534A] mt-0.5 leading-relaxed">
                Tận dụng 60% vốn từ gốc Hán giúp người Việt nhớ nghĩa cực nhanh.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF6F0] p-3">
              <Flame className="w-4 h-4 text-[#0F9D7A] mb-1.5" />
              <div className="text-xs font-extrabold text-[#1E1B18]">Tình huống thật</div>
              <p className="text-[11px] text-[#5C534A] mt-0.5 leading-relaxed">
                Gọi trà sữa, hỏi đường, mặc cả, tính tiền — học xong dùng được ngay.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF6F0] p-3">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED] mb-1.5" />
              <div className="text-xs font-extrabold text-[#1E1B18]">Đồng bộ Google</div>
              <p className="text-[11px] text-[#5C534A] mt-0.5 leading-relaxed">
                Lưu Streak, XP và kho từ SRS an toàn trên Supabase theo từng tài khoản.
              </p>
            </div>
          </div>

          {/* 3-stage summary */}
          <div className="pt-1 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#8C8277]">
              Cấu trúc 3 chặng nội dung
            </div>
            <div className="space-y-1.5">
              {stages.map((st) => {
                const count = lessons.filter((l) => l.stageId === st.id).length;
                const done = lessons.filter(
                  (l) => l.stageId === st.id && progress.completedLessonIds.includes(l.id)
                ).length;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => onNavigate('learn')}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#EFE9E0] hover:border-[#FF5A36]/50 text-left transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          done === count && count > 0 ? 'text-[#0F9D7A]' : 'text-[#D6CFC5]'
                        }`}
                      />
                      <span className="text-xs font-bold text-[#1E1B18] truncate">{st.title}</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#6E655C] shrink-0">
                      {done}/{count} bài
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] text-[#6E655C]">
            <span className="inline-flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[#D97706]" />
              Tổng cộng {lessons.length} bài học • {vocabList.length} từ vựng cốt lõi
            </span>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="font-bold text-[#FF5A36] hover:underline"
            >
              Xem toàn bộ lộ trình →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
