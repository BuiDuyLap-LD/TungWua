import React, { useEffect, useState } from 'react';
import { Award, Flame, Lock, Shield, Sparkles, Trophy } from 'lucide-react';
import { isSupabaseConfigured } from '../../core/api/supabase';
import {
  AuthUserMeta,
  fetchLeaderboard,
  LeaderboardEntry
} from '../../core/api/dataService';
import {
  getUserBadges,
  getXpRankInfo,
  STREAK_FREEZE_COST
} from '../../core/data/xpSystem';
import { UserProgress } from '../../core/types/curriculum';

interface AwardsViewProps {
  totalLessons: number;
  authUser: AuthUserMeta | null;
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<UserProgress>) => void;
}

export const AwardsView: React.FC<AwardsViewProps> = ({
  totalLessons,
  authUser,
  progress,
  onUpdateSettings
}) => {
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

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-8 animate-pop">
      <div>
        <h2 className="text-lg font-extrabold text-[#1E1B18]">Thành tích &amp; Xếp hạng</h2>
        <p className="text-xs text-[#6B6259]">
          Theo dõi cấp bậc XP, đổi Khiên giữ Streak, mở khóa huy hiệu và thi đua cùng cộng đồng
        </p>
      </div>

      {/* Summary Stats */}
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
          <Trophy className="w-6 h-6 text-[#0F9D7A] mx-auto mb-1" aria-hidden="true" />
          <div className="text-xl font-black text-[#1E1B18]">
            {progress.completedLessonIds.length}/{totalLessons}
          </div>
          <div className="text-[11px] font-bold text-[#6B6259]">Bài hoàn thành</div>
        </div>
      </div>

      {/* 1. XP Rank & Streak Freeze Shop */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-4">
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
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-[#D6CFC5] text-white text-xs font-bold transition shrink-0"
          >
            Đổi {STREAK_FREEZE_COST} XP
          </button>
        </div>
      </section>

      {/* 2. Achievement Badges */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-[#1E1B18] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FFB800]" aria-hidden="true" />
          Bộ sưu tập Huy hiệu ({badges.filter((b) => b.unlocked).length}/{badges.length})
        </h3>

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
      </section>

      {/* 3. Supabase Community Leaderboard */}
      <section className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#1E1B18] flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#FF5A36]" aria-hidden="true" />
            Bảng xếp hạng Top XP
          </h3>
          <span className="text-[11px] font-semibold text-[#6B6259]">Cộng đồng HánNgữGo</span>
        </div>

        {!isSupabaseConfigured || !authUser ? (
          <p className="text-xs text-[#6B6259]">
            Đăng nhập bằng Google trong mục Hồ sơ để xem bảng xếp hạng XP cùng cộng đồng.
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
      </section>
    </div>
  );
};
