import React, { useState } from 'react';
import { ArrowRight, Flame, Sparkles, Target } from 'lucide-react';
import { GoalIcon } from '../../core/components/GoalIcon';
import { getHskTrack, HSK_TRACKS, LEARNING_GOALS } from '../../core/data/hskTracks';
import { HskLevel, LearningGoalId } from '../../core/types/curriculum';

interface OnboardingModalProps {
  onComplete: (
    targetHskLevel: HskLevel,
    learningGoal: LearningGoalId,
    dailyGoalMinutes: 5 | 10 | 15,
    showPinyin: boolean
  ) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onComplete }) => {
  const [hskLevel, setHskLevel] = useState<HskLevel>(1);
  const [learningGoal, setLearningGoal] = useState<LearningGoalId>('daily');
  const [goalMinutes, setGoalMinutes] = useState<5 | 10 | 15>(10);
  const [showPinyin, setShowPinyin] = useState(true);

  const selectedTrack = getHskTrack(hskLevel);

  const handleSelectHsk = (level: HskLevel) => {
    setHskLevel(level);
    setShowPinyin(getHskTrack(level).recommendedPinyin);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/60 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl bg-[#FFFDF9] border border-[#E7E0D6] shadow-2xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto animate-pop">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center text-white font-hanzi text-2xl font-black shadow-md">
            语
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A36]">
              <Sparkles className="w-3.5 h-3.5" /> Thiết lập lộ trình cá nhân
            </span>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#1E1B18]">
              Chọn mục tiêu HSK của bạn
            </h1>
          </div>
        </div>

        <div className="space-y-4">
          {/* 1. HSK 1-6 selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6E655C] mb-2">
              1. Chọn cấp độ bắt đầu / mục tiêu (HSK 1 – 6)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {HSK_TRACKS.map((t) => (
                <button
                  key={t.level}
                  type="button"
                  onClick={() => handleSelectHsk(t.level)}
                  className={`py-2.5 px-2 rounded-2xl border-2 text-center transition ${
                    hskLevel === t.level
                      ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                      : 'border-[#EFE9E0] bg-white text-[#1E1B18] hover:border-[#D4C8B8]'
                  }`}
                >
                  <div className="text-xs font-black">{t.name}</div>
                  <div className="text-[10px] text-[#6E655C] mt-0.5">{t.vocabTarget}</div>
                </button>
              ))}
            </div>

            <div className="mt-2.5 rounded-2xl bg-white border border-[#EFE9E0] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#1E1B18] flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#FF5A36]" />
                  {selectedTrack.name}: {selectedTrack.tagline}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    selectedTrack.isContentReady
                      ? 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
                      : 'bg-[#FFB800]/18 text-[#92400E]'
                  }`}
                >
                  {selectedTrack.isContentReady ? 'Sẵn sàng' : 'Nền tảng (đang mở rộng từ)'}
                </span>
              </div>
              <p className="text-xs text-[#5C534A] mt-1 leading-relaxed">{selectedTrack.outcome}</p>
            </div>
          </div>

          {/* 2. Accompanying Goal */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6E655C] mb-2">
              2. Mục tiêu đi kèm tạo động lực
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LEARNING_GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setLearningGoal(g.id)}
                  className={`p-3 rounded-2xl border-2 text-left transition flex items-start gap-2.5 ${
                    learningGoal === g.id
                      ? 'border-[#0F9D7A] bg-[#0F9D7A]/8'
                      : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8]'
                  }`}
                >
                  <span className="w-8 h-8 rounded-xl bg-[#0F9D7A]/12 text-[#0F9D7A] flex items-center justify-center shrink-0">
                    <GoalIcon goalId={g.id} className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-[#1E1B18]">{g.label}</div>
                    <div className="text-[11px] text-[#6E655C]">{g.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Daily minutes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6E655C] mb-2">
              3. Thời gian học mỗi ngày
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {([
                { min: 5, label: 'Nhẹ nhàng', sub: '1 bài / ngày' },
                { min: 10, label: 'Đều đặn', sub: '2 bài / ngày' },
                { min: 15, label: 'Tăng tốc', sub: '3 bài / ngày' }
              ] as const).map((opt) => (
                <button
                  key={opt.min}
                  type="button"
                  onClick={() => setGoalMinutes(opt.min)}
                  className={`p-3 rounded-2xl border-2 text-left transition ${
                    goalMinutes === opt.min
                      ? 'border-[#FF5A36] bg-[#FF5A36]/8'
                      : 'border-[#EFE9E0] bg-white hover:border-[#D9CFC2]'
                  }`}
                >
                  <div className="flex items-center gap-1 font-extrabold text-sm text-[#1E1B18]">
                    <Flame
                      className={`w-4 h-4 ${
                        goalMinutes === opt.min ? 'text-[#FF5A36]' : 'text-[#A0968B]'
                      }`}
                    />
                    {opt.min} phút
                  </div>
                  <div className="text-[11px] font-semibold text-[#5C534A] mt-0.5">{opt.label}</div>
                  <div className="text-[10px] text-[#8C8277]">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onComplete(hskLevel, learningGoal, goalMinutes, showPinyin)}
          className="mt-5 w-full min-h-[48px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white font-bold text-sm shadow-lg shadow-[#FF5A36]/25 tactile-btn-primary hover:brightness-105 flex items-center justify-center gap-2"
        >
          Lưu lộ trình &amp; Bắt đầu học
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
