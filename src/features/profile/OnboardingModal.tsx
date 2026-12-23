import React, { useState } from 'react';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { isSupabaseConfigured } from '../../core/api/supabase';
import { signInWithGoogle } from '../../core/api/dataService';

interface OnboardingModalProps {
  onComplete: (dailyGoalMinutes: 5 | 10 | 15, showPinyin: boolean) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onComplete }) => {
  const [goal, setGoal] = useState<5 | 10 | 15>(10);
  const [showPinyin, setShowPinyin] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B18]/60 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl bg-[#FFFDF9] border border-[#E7E0D6] shadow-2xl p-6 animate-pop">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center text-white font-hanzi text-2xl font-black shadow-md">
            语
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A36]">
              <Sparkles className="w-3.5 h-3.5" /> Chào mừng đến với HánNgữGo
            </span>
            <h1 className="text-xl font-extrabold text-[#1E1B18]">
              Tiếng Trung Đời Sống cho Người Mới
            </h1>
          </div>
        </div>

        <p className="text-sm text-[#5C534A] leading-relaxed mb-5">
          Học qua tình huống thực tế hằng ngày, nhớ mặt chữ nhanh nhờ <strong>âm Hán-Việt</strong> và{' '}
          <strong>chiết tự bộ thủ</strong>. Chỉ 4 phút mỗi bài!
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6E655C] mb-2">
              Mục tiêu mỗi ngày của bạn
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
                  onClick={() => setGoal(opt.min)}
                  className={`p-3 rounded-2xl border-2 text-left transition ${
                    goal === opt.min
                      ? 'border-[#FF5A36] bg-[#FF5A36]/8'
                      : 'border-[#EFE9E0] bg-white hover:border-[#D9CFC2]'
                  }`}
                >
                  <div className="flex items-center gap-1 font-extrabold text-sm text-[#1E1B18]">
                    <Flame className={`w-4 h-4 ${goal === opt.min ? 'text-[#FF5A36]' : 'text-[#A0968B]'}`} />
                    {opt.min} phút
                  </div>
                  <div className="text-[11px] font-semibold text-[#5C534A] mt-0.5">{opt.label}</div>
                  <div className="text-[10px] text-[#8C8277]">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#EFE9E0]">
            <div>
              <div className="text-sm font-bold text-[#1E1B18]">Hiển thị phiên âm Pinyin</div>
              <div className="text-xs text-[#6E655C]">Khuyên bật cho người mới bắt đầu</div>
            </div>
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className={`w-12 h-7 rounded-full transition p-1 ${
                showPinyin ? 'bg-[#0F9D7A]' : 'bg-[#D6CFC5]'
              }`}
              aria-label="Bật tắt Pinyin"
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  showPinyin ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {isSupabaseConfigured && (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="w-full py-3 px-4 rounded-2xl border-2 border-[#EFE9E0] bg-white hover:bg-[#FAF6F0] text-[#1E1B18] font-bold text-sm flex items-center justify-center gap-2.5 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              Đăng nhập với Google để lưu tiến độ
            </button>
          )}

          <button
            type="button"
            onClick={() => onComplete(goal, showPinyin)}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white font-bold text-sm shadow-lg shadow-[#FF5A36]/25 hover:brightness-105 active:scale-[0.99] transition flex items-center justify-center gap-2"
          >
            Bắt đầu Bài 1 ngay
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
