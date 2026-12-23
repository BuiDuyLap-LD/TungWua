import React, { useEffect, useState } from 'react';
import {
  Award,
  BookMarked,
  Cloud,
  CloudOff,
  Flame,
  Lock,
  LogOut,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  Trash2,
  Trophy
} from 'lucide-react';
import { GoalIcon } from '../../core/components/GoalIcon';
import { isSupabaseConfigured, supabase } from '../../core/api/supabase';
import {
  AuthUserMeta,
  fetchLeaderboard,
  LeaderboardEntry,
  signInWithGoogle
} from '../../core/api/dataService';
import { getHskTrack, HSK_TRACKS, LEARNING_GOALS } from '../../core/data/hskTracks';
import {
  getUserBadges,
  getXpRankInfo,
  STREAK_FREEZE_COST
} from '../../core/data/xpSystem';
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

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [lbLoading, setLbLoading] = useState(false);

  const rankInfo = getXpRankInfo(progress.xp);
  const badges = getUserBadges(progress);
  const availableXp = Math.max(0, progress.xp - (progress.spentXp ?? 0));

  useEffect(() => {
    if (!isSupabaseConfigured || !authUser) return;
    setLbLoading(true);
    fetchLeaderboard(10).then((rows) => {
      setLeaderboard(rows);
      setLbLoading(false);
    });
  }, [authUser, progress.xp]);

  const handleBuyStreakFreeze = () => {
    if (availableXp < STREAK_FREEZE_COST) return;
    onUpdateSettings({
      spentXp: (progress.spentXp ?? 0) + STREAK_FREEZE_COST,
      streakFreezes: (progress.streakFreezes ?? 0) + 1
    });
  };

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
        <h2 className="text-lg font-extrabold text-[#1E1B18]">Hồ sơ &amp; Thành tích</h2>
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

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-white border-2 border-[#EFE9E0] p-4 text-center">
          <Flame className="w-6 h-6 text-[#FF5A36] mx-auto mb-1" aria-hidden="true" />
          <div className="text-xl font-black text-[#1E1B18]">{progress.streakDays}</div>
          <div className="text-[11px] font-bold text-[#6B6259]">Ngày liên tiếp</div>
        </div>
        <div className="rounded-2xl bg-white border-2 border-[#EFE9E0] p-4 text-center">
          <Award className="w-6 h-6 text-[#D97706] mx-auto mb-1" aria-hidden="true" />
          <div className="text-xl font-black text-[#1E1B18]">{progress.xp}</div>
          <div className="text-[11px] font-bold text-[#6B6259]">Tổng XP</div>
        </div>
        <div className="rounded-2xl bg-white border-2 border-[#EFE9E0] p-4 text-center">
          <BookMarked className="w-6 h-6 text-[#0F9D7A] mx-auto mb-1" aria-hidden="true" />
          <div className="text-xl font-black text-[#1E1B18]">
            {progress.completedLessonIds.length}/{totalLessons}
          </div>
          <div className="text-[11px] font-bold text-[#6B6259]">
            Bài xong ({learnedCount} từ)
          </div>
        </div>
      </div>

      {/* 1. XP Rank & Streak Freeze Shop */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${rankInfo.currentRank.badgeColor}`}
            >
              Cấp {rankInfo.currentRank.level}
            </span>
            <span className="text-sm font-extrabold text-[#1E1B18]">
              {rankInfo.currentRank.title}
            </span>
          </div>
          <span className="text-xs font-bold text-[#6B6259]">
            {rankInfo.nextRank
              ? `Còn ${rankInfo.xpToNext} XP → ${rankInfo.nextRank.title}`
              : 'Đã đạt cấp tối đa 🎉'}
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#F5EFE6] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF5A36] to-[#FFB800] transition-all duration-500"
            style={{ width: `${rankInfo.progressPct}%` }}
          />
        </div>

        {/* Streak Freeze Exchange */}
        <div className="rounded-2xl bg-[#FAF6F0] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0284C7]/12 text-[#0284C7] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-[#1E1B18]">
                Khiên bảo vệ Streak (Đang có: {progress.streakFreezes ?? 0})
              </div>
              <div className="text-[11px] text-[#6B6259]">
                Tự giữ chuỗi nếu lỡ quên học 1 ngày • XP khả dụng: <strong>{availableXp}</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={availableXp < STREAK_FREEZE_COST}
            onClick={handleBuyStreakFreeze}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-[#D6CFC5] text-white text-xs font-bold transition shrink-0"
          >
            Đổi {STREAK_FREEZE_COST} XP
          </button>
        </div>
      </div>

      {/* 2. Achievement Badges */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FFB800]" aria-hidden="true" />
            Bộ sưu tập Huy hiệu ({badges.filter((b) => b.unlocked).length}/{badges.length})
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl p-3 border text-left transition ${
                badge.unlocked
                  ? 'bg-[#FFFDF9] border-[#FFB800]/50 shadow-2xs'
                  : 'bg-[#FAF6F0]/70 border-[#EFE9E0] opacity-65'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                {badge.unlocked ? (
                  <Award className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
                ) : (
                  <Lock className="w-4 h-4 text-[#6B6259]" aria-hidden="true" />
                )}
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    badge.unlocked
                      ? 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
                      : 'bg-[#EFE9E0] text-[#6B6259]'
                  }`}
                >
                  {badge.unlocked ? 'Đã mở' : 'Khóa'}
                </span>
              </div>
              <div className="text-xs font-extrabold text-[#1E1B18]">{badge.title}</div>
              <div className="text-[10px] text-[#6B6259] mt-0.5 leading-snug">
                {badge.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Supabase Community Leaderboard */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#FF5A36]" aria-hidden="true" />
            Bảng xếp hạng Top XP
          </h3>
          <span className="text-[11px] font-semibold text-[#6B6259]">Cộng đồng HánNgữGo</span>
        </div>

        {!isSupabaseConfigured || !authUser ? (
          <p className="text-xs text-[#6B6259]">
            Đăng nhập bằng Google để xem bảng xếp hạng XP cùng cộng đồng học tiếng Trung.
          </p>
        ) : lbLoading ? (
          <p className="text-xs text-[#6B6259]">Đang tải bảng xếp hạng...</p>
        ) : leaderboard.length === 0 ? (
          <p className="text-xs text-[#6B6259]">
            Chưa có dữ liệu bảng xếp hạng. Hãy hoàn thành 1 bài học để ghi tên lên bảng vàng (và
            đảm bảo đã chạy <code className="px-1 rounded bg-[#FAF6F0]">database/schema.sql</code>{' '}
            mới nhất)!
          </p>
        ) : (
          <div className="space-y-2">
            {leaderboard.map((entry, idx) => {
              const isMe = entry.userId === authUser.id;
              return (
                <div
                  key={entry.userId}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border ${
                    isMe
                      ? 'bg-[#FF5A36]/8 border-[#FF5A36]/35'
                      : 'bg-[#FFFDF9] border-[#EFE9E0]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                        idx === 0
                          ? 'bg-[#FFB800] text-white'
                          : idx === 1
                          ? 'bg-[#94A3B8] text-white'
                          : idx === 2
                          ? 'bg-[#D97706] text-white'
                          : 'bg-[#FAF6F0] text-[#6B6259]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    {entry.avatarUrl ? (
                      <img
                        src={entry.avatarUrl}
                        alt={entry.displayName}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#FF5A36]/15 text-[#FF5A36] text-xs font-black flex items-center justify-center shrink-0">
                        {entry.displayName[0].toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[#1E1B18] truncate">
                        {entry.displayName} {isMe && '(Bạn)'}
                      </div>
                      <div className="text-[10px] text-[#6B6259]">
                        HSK {entry.targetHskLevel} • {entry.streakDays} ngày streak
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#D97706] shrink-0">
                    {entry.xp} XP
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Google Account & Supabase Sync Card */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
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
              className="shrink-0 min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-xs font-bold text-[#5C534A] transition"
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
      </div>

      {/* HSK 1-6 & Learning Goal Settings */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-4">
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
      </div>

      {/* Settings */}
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] divide-y divide-[#EFE9E0]">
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
      </div>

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
