import React, { useState } from 'react';
import { Cloud, CloudOff, LogOut, Smartphone, Target, Trash2 } from 'lucide-react';
import { GoalIcon } from '../../core/components/GoalIcon';
import { isSupabaseConfigured, supabase } from '../../core/api/supabase';
import { AuthUserMeta, signInWithGoogle } from '../../core/api/dataService';
import { getHskTrack, HSK_TRACKS, LEARNING_GOALS } from '../../core/data/hskTracks';
import { HskLevel, UserProgress } from '../../core/types/curriculum';

interface ProfileViewProps {
  dataSource: 'local' | 'supabase';
  authUser: AuthUserMeta | null;
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<UserProgress>) => void;
  onReset: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  dataSource,
  authUser,
  progress,
  onUpdateSettings,
  onReset
}) => {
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
    <div className="max-w-xl mx-auto space-y-5 pb-8 animate-pop">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-[#1E1B18]">Hồ sơ &amp; Cài đặt</h2>
          <p className="text-xs text-[#6B6259]">
            Quản lý tài khoản Google, cấp độ HSK và tùy chỉnh trải nghiệm học
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full ${
            dataSource === 'supabase'
              ? 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
              : 'bg-[#FAF6F0] text-[#6B6259]'
          }`}
        >
          {dataSource === 'supabase' ? (
            <>
              <Cloud className="w-3.5 h-3.5" aria-hidden="true" /> Supabase DB
            </>
          ) : (
            <>
              <CloudOff className="w-3.5 h-3.5" aria-hidden="true" /> Local Mode
            </>
          )}
        </span>
      </div>

      {/* 1. Google Account */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#0F9D7A]" aria-hidden="true" />
          <h3 className="text-sm font-extrabold text-[#1E1B18]">Tài khoản Google (Supabase)</h3>
        </div>

        {!isSupabaseConfigured ? (
          <p className="text-xs text-[#6B6259] leading-relaxed">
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
                <div className="text-xs text-[#6B6259] truncate">{authUser.email}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-xs font-bold text-[#5C534A] transition"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" /> Đăng xuất
            </button>
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            <p className="text-xs text-[#6B6259] leading-relaxed">
              Đăng nhập nhanh bằng tài khoản Google để lưu trữ XP, Streak, bài học và kho từ SRS
              riêng biệt trên Supabase.
            </p>
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={authLoading}
              className="w-full min-h-[48px] py-3 px-4 rounded-2xl border-2 border-[#EFE9E0] bg-white hover:bg-[#FAF6F0] text-[#1E1B18] font-bold text-sm flex items-center justify-center gap-3 shadow-xs transition disabled:opacity-60"
            >
              <span>{authLoading ? 'Đang chuyển tới Google...' : 'Đăng nhập bằng Google'}</span>
            </button>
            {authError && <p className="text-xs font-semibold text-[#DC2626]">{authError}</p>}
          </div>
        )}
      </section>

      {/* 2. HSK 1-6 & Learning Goal Settings */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#FF5A36]" aria-hidden="true" />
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
              className={`min-h-[48px] py-2 px-2 rounded-2xl border-2 text-center transition ${
                progress.targetHskLevel === t.level
                  ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                  : 'border-[#EFE9E0] bg-[#FFFDF9] text-[#1E1B18] hover:border-[#D4C8B8]'
              }`}
            >
              <div className="text-xs font-black">{t.name}</div>
              <div className="text-[10px] text-[#6B6259]">{t.vocabTarget}</div>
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
                  * Ghi chú: Hệ thống hiện có trọn bộ 150 từ HSK 1; phần từ vựng chuyên sâu cho{' '}
                  {track.name} sẽ tự động cập nhật khi kho từ được mở rộng.
                </p>
              )}
            </div>
          );
        })()}

        <div>
          <div className="text-xs font-bold text-[#6B6259] mb-2">Mục tiêu tạo động lực:</div>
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
      </section>

      {/* 3. General Preferences */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] divide-y divide-[#EFE9E0]">
        <div className="p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#1E1B18]">Hiển thị phiên âm Pinyin</div>
            <div className="text-xs text-[#6B6259]">
              Tắt Pinyin khi bạn muốn thử thách đọc mặt chữ Hán thuần túy
            </div>
          </div>
          <button
            type="button"
            onClick={() => onUpdateSettings({ showPinyin: !progress.showPinyin })}
            className={`w-12 h-7 rounded-full transition p-1 shrink-0 ${
              progress.showPinyin ? 'bg-[#0F9D7A]' : 'bg-[#D6CFC5]'
            }`}
            aria-label="Bật tắt Pinyin"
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
            <div className="text-xs text-[#6B6259]">Số phút học mỗi ngày</div>
          </div>
          <div className="flex gap-2">
            {([5, 10, 15] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onUpdateSettings({ dailyGoalMinutes: m })}
                className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold transition ${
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
      </section>

      {/* PWA Install Tip */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0F9D7A]/10 to-[#38BDF8]/10 border border-[#0F9D7A]/20 p-4 flex gap-3">
        <Smartphone className="w-6 h-6 text-[#0F9D7A] shrink-0 mt-0.5" aria-hidden="true" />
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
        className="w-full min-h-[44px] py-3 rounded-2xl border border-[#EF4444]/30 text-[#DC2626] hover:bg-[#EF4444]/8 text-xs font-bold flex items-center justify-center gap-2 transition"
      >
        <Trash2 className="w-4 h-4" aria-hidden="true" />
        Đặt lại tiến độ học
      </button>
    </div>
  );
};
