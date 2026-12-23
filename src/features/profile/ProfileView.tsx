import React, { useState } from 'react';
import { Award, BookMarked, Cloud, CloudOff, Flame, LogOut, Smartphone, Target, Trash2 } from 'lucide-react';
import { GoalIcon } from '../../core/components/GoalIcon';
import { isSupabaseConfigured, supabase } from '../../core/api/supabase';
import { AuthUserMeta, signInWithGoogle } from '../../core/api/dataService';
import { getHskTrack, HSK_TRACKS, LEARNING_GOALS } from '../../core/data/hskTracks';
import { HskLevel, UserProgress } from '../../core/types/curriculum';

interface ProfileViewProps {
  totalLessons: number;
  dataSource: 'local' | 'supabase';
  authUser: AuthUserMeta | null;
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<UserProgress>) => void;
  onReset: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  totalLessons,
  dataSource,
  authUser,
  progress,
  onUpdateSettings,
  onReset
}) => {
  const learnedCount = Object.keys(progress.srsCards).length;
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError(null);
    const { error } = await signInWithGoogle();
    if (error) {
      setAuthError(error);
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setAuthError(null);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold text-[#1E1B18]">Hồ sơ & Cài đặt học tập</h2>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
            dataSource === 'supabase'
              ? 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
              : 'bg-[#FAF6F0] text-[#6E655C]'
          }`}
        >
          {dataSource === 'supabase' ? (
            <>
              <Cloud className="w-3.5 h-3.5" /> Supabase DB
            </>
          ) : (
            <>
              <CloudOff className="w-3.5 h-3.5" /> Local Mode
            </>
          )}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4 text-center">
          <Flame className="w-6 h-6 text-[#FF5A36] mx-auto mb-1" />
          <div className="text-xl font-black text-[#1E1B18]">{progress.streakDays}</div>
          <div className="text-[11px] font-bold text-[#6E655C]">Ngày liên tiếp</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4 text-center">
          <Award className="w-6 h-6 text-[#D97706] mx-auto mb-1" />
          <div className="text-xl font-black text-[#1E1B18]">{progress.xp}</div>
          <div className="text-[11px] font-bold text-[#6E655C]">Tổng XP</div>
        </div>
        <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4 text-center">
          <BookMarked className="w-6 h-6 text-[#0F9D7A] mx-auto mb-1" />
          <div className="text-xl font-black text-[#1E1B18]">
            {progress.completedLessonIds.length}/{totalLessons}
          </div>
          <div className="text-[11px] font-bold text-[#6E655C]">Bài đã xong ({learnedCount} từ)</div>
        </div>
      </div>

      {/* Google Account & Supabase Sync Card */}
      <div className="rounded-3xl bg-white border border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#0F9D7A]" />
          <h3 className="text-sm font-extrabold text-[#1E1B18]">Tài khoản Google (Supabase)</h3>
        </div>

        {!isSupabaseConfigured ? (
          <p className="text-xs text-[#6E655C] leading-relaxed">
            App đang chạy chế độ <strong>Local-first</strong>. Hãy điền{' '}
            <code className="px-1.5 py-0.5 rounded bg-[#FAF6F0]">VITE_SUPABASE_URL</code> &amp;{' '}
            <code className="px-1.5 py-0.5 rounded bg-[#FAF6F0]">VITE_SUPABASE_ANON_KEY</code>{' '}
            vào file <code className="px-1.5 py-0.5 rounded bg-[#FAF6F0]">.env</code> để bật đăng
            nhập Google.
          </p>
        ) : authUser ? (
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3 min-w-0">
              {authUser.avatarUrl ? (
                <img
                  src={authUser.avatarUrl}
                  alt={authUser.displayName ?? 'Avatar'}
                  className="w-11 h-11 rounded-full border border-[#EFE9E0] object-cover shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-[#FF5A36]/15 text-[#FF5A36] font-extrabold flex items-center justify-center shrink-0">
                  {(authUser.displayName || authUser.email || 'U')[0].toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#1E1B18] truncate">
                  {authUser.displayName || 'Người học HánNgữGo'}
                </div>
                <div className="text-xs text-[#6E655C] truncate">{authUser.email}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-xs font-bold text-[#5C534A] transition"
            >
              <LogOut className="w-4 h-4" /> Đăng xuất
            </button>
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            <p className="text-xs text-[#6E655C] leading-relaxed">
              Đăng nhập nhanh bằng tài khoản Google để lưu trữ XP, Streak, bài học và kho từ SRS
              riêng biệt trên Supabase.
            </p>
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={authLoading}
              className="w-full py-3 px-4 rounded-2xl border-2 border-[#EFE9E0] bg-white hover:bg-[#FAF6F0] text-[#1E1B18] font-bold text-sm flex items-center justify-center gap-3 shadow-xs transition disabled:opacity-60"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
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
              {authLoading ? 'Đang chuyển tới Google...' : 'Đăng nhập bằng Google'}
            </button>
            {authError && <p className="text-xs font-semibold text-[#DC2626]">{authError}</p>}
          </div>
        )}
      </div>

      {/* HSK 1-6 & Learning Goal Settings */}
      <div className="rounded-3xl bg-white border border-[#EFE9E0] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#FF5A36]" />
            <h3 className="text-sm font-extrabold text-[#1E1B18]">
              Lộ trình HSK (1 – 6) &amp; Mục tiêu đi kèm
            </h3>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FF5A36]/12 text-[#FF5A36]">
            HSK {progress.targetHskLevel}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {HSK_TRACKS.map((t) => (
            <button
              key={t.level}
              type="button"
              onClick={() =>
                onUpdateSettings({
                  targetHskLevel: t.level as HskLevel,
                  showPinyin: t.recommendedPinyin
                })
              }
              className={`py-2 px-2 rounded-2xl border-2 text-center transition ${
                progress.targetHskLevel === t.level
                  ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                  : 'border-[#EFE9E0] bg-[#FFFDF9] text-[#1E1B18] hover:border-[#D4C8B8]'
              }`}
            >
              <div className="text-xs font-black">{t.name}</div>
              <div className="text-[10px] text-[#6E655C]">{t.vocabTarget}</div>
            </button>
          ))}
        </div>

        {(() => {
          const track = getHskTrack(progress.targetHskLevel);
          return (
            <div className="rounded-2xl bg-[#FAF6F0] p-3.5 text-xs space-y-1">
              <div className="font-extrabold text-[#1E1B18]">
                Trọng tâm {track.name} ({track.tagline}):
              </div>
              <p className="text-[#5C534A] leading-relaxed">{track.outcome}</p>
              {!track.isContentReady && (
                <p className="text-[11px] text-[#92400E] font-semibold pt-1">
                  * Ghi chú: Hệ thống hiện có bộ từ nền tảng HSK 1–2; phần từ vựng chuyên sâu cho{' '}
                  {track.name} sẽ tự động cập nhật khi kho từ được mở rộng.
                </p>
              )}
            </div>
          );
        })()}

        <div>
          <div className="text-xs font-bold text-[#6E655C] mb-2">Mục tiêu tạo động lực:</div>
          <div className="grid grid-cols-2 gap-2">
            {LEARNING_GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => onUpdateSettings({ learningGoal: g.id })}
                className={`min-h-[44px] p-2.5 rounded-2xl tactile-card text-left flex items-center gap-2.5 ${
                  progress.learningGoal === g.id
                    ? 'border-[#0F9D7A] bg-[#0F9D7A]/8'
                    : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8]'
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-[#0F9D7A]/12 text-[#0F9D7A] flex items-center justify-center shrink-0">
                  <GoalIcon goalId={g.id} className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold text-[#1E1B18]">{g.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="rounded-3xl bg-white border border-[#EFE9E0] divide-y divide-[#EFE9E0]">
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#1E1B18]">Hiển thị phiên âm Pinyin</div>
            <div className="text-xs text-[#6E655C]">
              Tắt Pinyin khi bạn muốn thử thách đọc mặt chữ Hán thuần túy
            </div>
          </div>
          <button
            type="button"
            onClick={() => onUpdateSettings({ showPinyin: !progress.showPinyin })}
            className={`w-12 h-7 rounded-full transition p-1 shrink-0 ${
              progress.showPinyin ? 'bg-[#0F9D7A]' : 'bg-[#D6CFC5]'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                progress.showPinyin ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#1E1B18]">Mục tiêu hằng ngày</div>
            <div className="text-xs text-[#6E655C]">Số phút học mỗi ngày</div>
          </div>
          <div className="flex gap-1.5">
            {([5, 10, 15] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onUpdateSettings({ dailyGoalMinutes: m })}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  progress.dailyGoalMinutes === m
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#FAF6F0] text-[#5C534A]'
                }`}
              >
                {m}p
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PWA Install Tip */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0F9D7A]/10 to-[#38BDF8]/10 border border-[#0F9D7A]/20 p-4 flex gap-3">
        <Smartphone className="w-6 h-6 text-[#0F9D7A] shrink-0 mt-0.5" />
        <div className="text-xs text-[#1E1B18] leading-relaxed">
          <strong>Cài đặt như App trên điện thoại (PWA):</strong> Mở trang này bằng Chrome (Android)
          hoặc Safari (iPhone) → Chọn <strong>"Thêm vào Màn hình chính"</strong> để học mượt mà cả
          khi không có mạng!
        </div>
      </div>

      {/* Reset */}
      <button
        type="button"
        onClick={() => {
          if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ học không?')) {
            onReset();
          }
        }}
        className="w-full py-3 rounded-2xl border border-[#EF4444]/30 text-[#DC2626] hover:bg-[#EF4444]/8 text-xs font-bold flex items-center justify-center gap-2 transition"
      >
        <Trash2 className="w-4 h-4" />
        Đặt lại tiến độ học
      </button>
    </div>
  );
};
