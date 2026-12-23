import React from 'react';
import { BookOpen, CheckCircle2, Clock, Lock, Play, Sparkles, Target, Volume2 } from 'lucide-react';
import { GoalIcon } from '../../core/components/GoalIcon';
import { getHskTrack, getLearningGoal } from '../../core/data/hskTracks';
import { Lesson, Stage, UserProgress } from '../../core/types/curriculum';

interface LearningPathProps {
  stages: Stage[];
  lessons: Lesson[];
  progress: UserProgress;
  onStartLesson: (lesson: Lesson) => void;
  onOpenToneGuide: () => void;
}

export const LearningPath: React.FC<LearningPathProps> = ({
  stages,
  lessons,
  progress,
  onStartLesson,
  onOpenToneGuide
}) => {
  const goalPct = Math.min(100, Math.round((progress.todayMinutes / progress.dailyGoalMinutes) * 100));
  const hskTrack = getHskTrack(progress.targetHskLevel);
  const goalInfo = getLearningGoal(progress.learningGoal);

  // Order stages by priority for the selected HSK level
  const orderedStages = [...stages].sort((a, b) => {
    const idxA = hskTrack.priorityStageIds.indexOf(a.id);
    const idxB = hskTrack.priorityStageIds.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  // Determine the next recommended lesson
  const nextLesson =
    lessons.find((l) => !progress.completedLessonIds.includes(l.id)) || lessons[lessons.length - 1];

  const isLessonUnlocked = (lesson: Lesson): boolean => {
    if (lesson.order === 1) return true;
    if (progress.completedLessonIds.includes(lesson.id)) return true;
    const prev = lessons.find((l) => l.order === lesson.order - 1);
    return prev ? progress.completedLessonIds.includes(prev.id) : true;
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Daily goal & Quick action banner */}
      <div className="rounded-3xl bg-white border border-[#EFE9E0] p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                Mục tiêu hôm nay
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#FAF6F0] text-[#5C534A]">
                {progress.todayMinutes}/{progress.dailyGoalMinutes} phút
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#1E1B18] mt-0.5">
              {goalPct >= 100
                ? 'Tuyệt vời! Bạn đã đạt mục tiêu hôm nay 🎉'
                : `Tiếp tục: ${nextLesson.title}`}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenToneGuide}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#F1E9DD] text-[#5C534A] text-xs font-bold transition"
            >
              <Volume2 className="w-4 h-4 text-[#FF5A36]" aria-hidden="true" />
              4 Thanh điệu
            </button>
            <button
              type="button"
              onClick={() => onStartLesson(nextLesson)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white text-xs font-bold shadow-md shadow-[#FF5A36]/20 tactile-btn-primary hover:brightness-105"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              Học ngay
            </button>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#F5EFE6] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#FFB800] transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      </div>

      {/* HSK Track Focus Banner */}
      <div className="rounded-2xl bg-[#FAF6F0] border border-[#EFE9E0] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <Target className="w-4 h-4 text-[#FF5A36] shrink-0" aria-hidden="true" />
          <span className="inline-flex flex-wrap items-center gap-1.5">
            Đang ưu tiên lộ trình <strong>{hskTrack.name}</strong> ({hskTrack.vocabTarget}) •
            <span className="inline-flex items-center gap-1 font-bold text-[#0F9D7A]">
              <GoalIcon goalId={goalInfo.id} className="w-3.5 h-3.5" />
              {goalInfo.label}
            </span>
          </span>
        </div>
        {!hskTrack.isContentReady && (
          <span className="text-[11px] font-semibold text-[#92400E]">
            Đang học bộ nền tảng (kho từ {hskTrack.name} sẽ cập nhật thêm)
          </span>
        )}
      </div>

      {/* Stages & Lesson Path */}
      <div className="space-y-8">
        {orderedStages.map((stage, stageIdx) => {
          const stageLessons = lessons.filter((l) => l.stageId === stage.id);
          const completedInStage = stageLessons.filter((l) =>
            progress.completedLessonIds.includes(l.id)
          ).length;

          return (
            <section key={stage.id} className="space-y-3.5">
              {/* Stage Header */}
              <div
                className={`rounded-3xl bg-gradient-to-br ${stage.accentBg} border border-[#EFE9E0] p-4 sm:p-5`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${stage.badgeColor}`}
                      >
                        {completedInStage}/{stageLessons.length} bài hoàn thành
                      </span>
                      {stageIdx === 0 && (
                        <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-[#FF5A36]">
                          Ưu tiên cho {hskTrack.name}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#1E1B18]">{stage.title}</h3>
                    <p className="text-xs sm:text-sm text-[#5C534A] mt-0.5">{stage.description}</p>
                  </div>
                </div>
              </div>

              {/* Lesson Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stageLessons.map((lesson) => {
                  const completed = progress.completedLessonIds.includes(lesson.id);
                  const unlocked = isLessonUnlocked(lesson);
                  const isCurrent = nextLesson.id === lesson.id && !completed;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => unlocked && onStartLesson(lesson)}
                      disabled={!unlocked}
                      className={`group relative text-left rounded-2xl p-4 tactile-card ${
                        completed
                          ? 'bg-white border-[#0F9D7A]/40 hover:border-[#0F9D7A] shadow-xs'
                          : isCurrent
                          ? 'bg-white border-[#FF5A36] shadow-md shadow-[#FF5A36]/10'
                          : unlocked
                          ? 'bg-white border-[#EFE9E0] hover:border-[#D4C8B8]'
                          : 'bg-[#FAF6F0]/80 border-[#EFE9E0] opacity-70'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                            completed
                              ? 'bg-[#0F9D7A]/12'
                              : isCurrent
                              ? 'bg-[#FF5A36]/12'
                              : 'bg-[#F5EFE6]'
                          }`}
                        >
                          {unlocked ? lesson.icon : <Lock className="w-5 h-5 text-[#9C9184]" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C8277]">
                              Bài {lesson.order}
                            </span>
                            {completed ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F9D7A]">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Đã xong
                              </span>
                            ) : isCurrent ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FF5A36]/12 text-[#FF5A36]">
                                <Sparkles className="w-3 h-3" /> Tiếp theo
                              </span>
                            ) : null}
                          </div>

                          <h4 className="font-extrabold text-sm sm:text-base text-[#1E1B18] mt-0.5 truncate">
                            {lesson.title}
                          </h4>
                          <p className="text-xs text-[#6E655C] line-clamp-1 mt-0.5">
                            {lesson.subtitle}
                          </p>

                          <div className="flex items-center gap-3 mt-2.5 text-[11px] font-semibold text-[#7A7066]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {lesson.durationMinutes} phút
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="w-3.5 h-3.5" /> {lesson.vocabIds.length} từ mới
                            </span>
                            <span className="text-[#D97706] font-bold">+{lesson.xpReward} XP</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
