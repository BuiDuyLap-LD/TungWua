import React, { useEffect, useMemo, useState } from 'react';
import { Award, Check, Play, RotateCcw, Sparkles, Timer, Zap } from 'lucide-react';
import { VocabItem } from '../../core/types/curriculum';
import { speakChinese } from '../../core/utils/speech';

interface MatchGame60sProps {
  vocabBank: Record<string, VocabItem>;
  learnedIds: string[];
  showPinyin: boolean;
  onAwardXp: (xp: number) => void;
  onSwitchToFlashcard: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ROUND_SIZE = 5;
const GAME_DURATION = 60;

export const MatchGame60s: React.FC<MatchGame60sProps> = ({
  vocabBank,
  learnedIds,
  showPinyin,
  onAwardXp,
  onSwitchToFlashcard
}) => {
  const pool = useMemo(() => {
    const all = Object.values(vocabBank);
    const learned = learnedIds.map((id) => vocabBank[id]).filter(Boolean);
    if (learned.length >= ROUND_SIZE) return learned;
    const extras = all.filter((v) => !learnedIds.includes(v.id));
    return [...learned, ...extras].slice(0, Math.max(ROUND_SIZE, learned.length));
  }, [vocabBank, learnedIds]);

  const usingStarterFallback = learnedIds.length < ROUND_SIZE;

  const [phase, setPhase] = useState<'ready' | 'playing' | 'finished'>('ready');
  const [timeLeft, setTimeLeft] = useState<number>(GAME_DURATION);
  const [matchedTotal, setMatchedTotal] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [bestCombo, setBestCombo] = useState<number>(0);

  // Current round cards
  const [leftCards, setLeftCards] = useState<VocabItem[]>([]);
  const [rightCards, setRightCards] = useState<VocabItem[]>([]);
  const [roundMatchedIds, setRoundMatchedIds] = useState<string[]>([]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState(false);

  const dealRound = () => {
    const picked = shuffle(pool).slice(0, Math.min(ROUND_SIZE, pool.length));
    setLeftCards(shuffle(picked));
    setRightCards(shuffle(picked));
    setRoundMatchedIds([]);
    setSelectedLeftId(null);
    setSelectedRightId(null);
  };

  const startGame = () => {
    setPhase('playing');
    setTimeLeft(GAME_DURATION);
    setMatchedTotal(0);
    setCombo(0);
    setBestCombo(0);
    dealRound();
  };

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      setPhase('finished');
      const earned = matchedTotal * 3;
      if (earned > 0) {
        onAwardXp(earned);
      }
      return;
    }
    const timer = window.setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft]);

  // Evaluate pair when both sides are selected
  useEffect(() => {
    if (!selectedLeftId || !selectedRightId) return;

    if (selectedLeftId === selectedRightId) {
      const matchedItem = vocabBank[selectedLeftId];
      if (matchedItem) {
        speakChinese(matchedItem.hanzi, 0.95);
      }
      const nextMatched = [...roundMatchedIds, selectedLeftId];
      setRoundMatchedIds(nextMatched);
      setMatchedTotal((m) => m + 1);
      setCombo((c) => {
        const next = c + 1;
        setBestCombo((b) => Math.max(b, next));
        return next;
      });
      setSelectedLeftId(null);
      setSelectedRightId(null);

      // Deal next round immediately when current round is cleared
      if (nextMatched.length >= leftCards.length && timeLeft > 0) {
        window.setTimeout(() => {
          dealRound();
        }, 240);
      }
    } else {
      setWrongFlash(true);
      setCombo(0);
      const t = window.setTimeout(() => {
        setWrongFlash(false);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 340);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLeftId, selectedRightId]);

  if (phase === 'ready') {
    return (
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-6 sm:p-8 text-center space-y-5 animate-pop">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#FFB800] text-white flex items-center justify-center shadow-lg shadow-[#FF5A36]/20">
          <Zap className="w-8 h-8 fill-current" />
        </div>
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A36] bg-[#FF5A36]/10 px-3 py-1 rounded-full">
            Mini-game phản xạ
          </span>
          <h3 className="text-xl font-black text-[#1E1B18] mt-2">Ghép cặp nhanh 60 giây</h3>
          <p className="text-xs sm:text-sm text-[#5C534A] mt-1.5 max-w-md mx-auto leading-relaxed">
            Chạm chọn thẻ <strong>Hán tự</strong> bên trái và <strong>Nghĩa / Âm Hán-Việt</strong>{' '}
            tương ứng bên phải. Mỗi cặp đúng được <strong>+3 XP</strong> và tự phát âm chuẩn!
          </p>
          {usingStarterFallback && (
            <p className="text-[11px] text-[#92400E] bg-[#FFB800]/15 inline-block px-3 py-1 rounded-full mt-3 font-semibold">
              Đang bổ sung thêm từ mẫu Bài 1 để đủ bộ ghép cặp
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white font-extrabold text-sm shadow-lg shadow-[#FF5A36]/25 hover:brightness-105 active:scale-[0.99] transition"
        >
          <Play className="w-4 h-4 fill-current" />
          Bắt đầu 60 giây
        </button>
      </div>
    );
  }

  if (phase === 'finished') {
    const xpEarned = matchedTotal * 3;
    return (
      <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-6 sm:p-8 text-center space-y-5 animate-pop">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#0F9D7A] to-[#38BDF8] text-white flex items-center justify-center shadow-lg">
          <Award className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-[#1E1B18]">Hết giờ! Làm tốt lắm 🎉</h3>
          <p className="text-xs text-[#6E655C] mt-1">
            Phản xạ mặt chữ của bạn đang nhanh lên từng ngày đấy!
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
          <div className="rounded-2xl bg-[#FAF6F0] p-3">
            <div className="text-xl font-black text-[#1E1B18]">{matchedTotal}</div>
            <div className="text-[11px] font-bold text-[#6E655C]">Cặp đúng</div>
          </div>
          <div className="rounded-2xl bg-[#FAF6F0] p-3">
            <div className="text-xl font-black text-[#FF5A36]">{bestCombo}x</div>
            <div className="text-[11px] font-bold text-[#6E655C]">Combo</div>
          </div>
          <div className="rounded-2xl bg-[#FAF6F0] p-3">
            <div className="text-xl font-black text-[#D97706]">+{xpEarned}</div>
            <div className="text-[11px] font-bold text-[#6E655C]">XP thưởng</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={startGame}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#FF5A36]/20"
          >
            <RotateCcw className="w-4 h-4" />
            Chơi lại 60s
          </button>
          <button
            type="button"
            onClick={onSwitchToFlashcard}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-[#1E1B18] font-bold text-sm transition"
          >
            Về Flashcard SRS
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-pop">
      {/* HUD Bar */}
      <div className="rounded-2xl bg-white border border-[#EFE9E0] px-4 py-3 flex items-center justify-between gap-3 shadow-2xs">
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-black ${
            timeLeft <= 10
              ? 'bg-[#EF4444]/15 text-[#DC2626] animate-pulse'
              : 'bg-[#FF5A36]/12 text-[#FF5A36]'
          }`}
        >
          <Timer className="w-4 h-4" />
          {timeLeft}s
        </div>

        <div className="flex items-center gap-3 text-xs font-extrabold">
          <span className="text-[#0F9D7A] flex items-center gap-1">
            <Check className="w-4 h-4" /> {matchedTotal} cặp
          </span>
          {combo >= 2 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800]/20 text-[#B45309] flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {combo}x
            </span>
          )}
        </div>
      </div>

      {/* 2-Column Matching Board */}
      <div className="grid grid-cols-2 gap-3">
        {/* Left Column: Hanzi */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C8277] text-center">
            Chữ Hán
          </div>
          {leftCards.map((item) => {
            const isMatched = roundMatchedIds.includes(item.id);
            const isSelected = selectedLeftId === item.id;
            const isWrong = isSelected && wrongFlash;

            return (
              <button
                key={`L-${item.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedLeftId(isSelected ? null : item.id)}
                className={`w-full min-h-[72px] px-3 py-2.5 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center ${
                  isMatched
                    ? 'border-[#0F9D7A]/25 bg-[#0F9D7A]/8 text-[#0F9D7A] opacity-55'
                    : isWrong
                    ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#DC2626]'
                    : isSelected
                    ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#1E1B18] shadow-sm'
                    : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8] text-[#1E1B18]'
                }`}
              >
                <span className="font-hanzi text-2xl font-black leading-tight">{item.hanzi}</span>
                {showPinyin && (
                  <span className="text-[11px] font-semibold text-[#FF5A36] mt-0.5">
                    {item.pinyin}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: Meaning + Han-Viet */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C8277] text-center">
            Nghĩa &amp; Hán-Việt
          </div>
          {rightCards.map((item) => {
            const isMatched = roundMatchedIds.includes(item.id);
            const isSelected = selectedRightId === item.id;
            const isWrong = isSelected && wrongFlash;

            return (
              <button
                key={`R-${item.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => setSelectedRightId(isSelected ? null : item.id)}
                className={`w-full min-h-[72px] px-3 py-2.5 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center ${
                  isMatched
                    ? 'border-[#0F9D7A]/25 bg-[#0F9D7A]/8 text-[#0F9D7A] opacity-55'
                    : isWrong
                    ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#DC2626]'
                    : isSelected
                    ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#1E1B18] shadow-sm'
                    : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8] text-[#1E1B18]'
                }`}
              >
                <span className="text-xs sm:text-sm font-extrabold leading-snug">
                  {item.meaning}
                </span>
                <span className="text-[10px] font-bold text-[#92400E] mt-0.5">
                  HV: {item.hanViet}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
