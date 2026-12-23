import React, { useMemo, useState } from 'react';
import { Brain, Check, Layers, RotateCcw, Sparkles, Volume2, Zap } from 'lucide-react';
import { UserProgress, VocabItem } from '../../core/types/curriculum';
import { getDueSrsVocabIds } from '../../core/utils/srs';
import { speakChinese } from '../../core/utils/speech';
import { MatchGame60s } from './MatchGame60s';

interface SrsReviewViewProps {
  vocabBank: Record<string, VocabItem>;
  progress: UserProgress;
  onReviewCard: (vocabId: string, remembered: boolean) => void;
  onAwardXp: (xp: number) => void;
}

export const SrsReviewView: React.FC<SrsReviewViewProps> = ({
  vocabBank,
  progress,
  onReviewCard,
  onAwardXp
}) => {
  const learnedIds = Object.keys(progress.srsCards);
  const dueIds = useMemo(() => getDueSrsVocabIds(progress.srsCards), [progress.srsCards]);

  const [mode, setMode] = useState<'flashcard' | 'match60s'>('flashcard');
  const [practiceAll, setPracticeAll] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);

  const activeQueue = practiceAll ? learnedIds : dueIds;
  const currentId = activeQueue[cursor % Math.max(1, activeQueue.length)];
  const currentVocab = currentId ? vocabBank[currentId] : undefined;

  const handleRate = (remembered: boolean) => {
    if (!currentVocab) return;
    onReviewCard(currentVocab.id, remembered);
    setFlipped(false);
    setCursor((c) => c + 1);
  };

  return (
    <div className="max-w-lg mx-auto space-y-5 pb-8">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#1E1B18]">Ôn tập thông minh (SRS)</h2>
          <p className="text-xs text-[#6E655C]">
            {mode === 'match60s'
              ? 'Ghép nhanh Hán tự với Nghĩa / Hán-Việt trong 60 giây'
              : learnedIds.length === 0
              ? 'Hoàn thành Bài 1 để nạp từ vào kho ôn tập'
              : practiceAll
              ? `Đang ôn tự do • ${learnedIds.length} từ đã học`
              : `Còn ${dueIds.length} từ cần ôn ngay`}
          </p>
        </div>

        {/* Segmented Tab */}
        <div className="inline-flex p-1 rounded-2xl bg-[#F5EFE6] border border-[#EFE9E0] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'flashcard'
                ? 'bg-white text-[#1E1B18] shadow-xs'
                : 'text-[#6E655C] hover:text-[#1E1B18]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#0F9D7A]" />
            Flashcard
            {dueIds.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#FF5A36] text-white text-[10px]">
                {dueIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMode('match60s')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              mode === 'match60s'
                ? 'bg-white text-[#FF5A36] shadow-xs'
                : 'text-[#6E655C] hover:text-[#1E1B18]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            Ghép cặp 60s
          </button>
        </div>
      </div>

      {/* MODE 1: 60s MATCH MINI-GAME */}
      {mode === 'match60s' ? (
        <MatchGame60s
          vocabBank={vocabBank}
          learnedIds={learnedIds}
          showPinyin={progress.showPinyin}
          onAwardXp={onAwardXp}
          onSwitchToFlashcard={() => setMode('flashcard')}
        />
      ) : learnedIds.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#EFE9E0] p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF5A36]/10 flex items-center justify-center text-[#FF5A36]">
            <Brain className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-extrabold text-[#1E1B18]">Kho ôn tập SRS đang trống</h3>
          <p className="text-sm text-[#5C534A] max-w-sm mx-auto">
            Hãy hoàn thành <strong>Bài 1</strong> trong mục Lộ trình để thêm từ vựng vào kho SRS,
            hoặc thử ngay mini-game ghép cặp bên cạnh!
          </p>
          <button
            type="button"
            onClick={() => setMode('match60s')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FF5A36]/12 hover:bg-[#FF5A36]/20 text-[#FF5A36] font-bold text-xs transition"
          >
            <Zap className="w-4 h-4 fill-current" />
            Chơi thử Ghép cặp 60s ngay
          </button>
        </div>
      ) : activeQueue.length === 0 || !currentVocab ? (
        <div className="rounded-3xl bg-white border border-[#EFE9E0] p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0F9D7A]/12 flex items-center justify-center text-[#0F9D7A]">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-extrabold text-[#1E1B18]">
            Bạn đã ôn xong toàn bộ từ đến hạn!
          </h3>
          <p className="text-sm text-[#5C534A] max-w-md mx-auto">
            Hiện có <strong>{learnedIds.length} từ</strong> trong bộ nhớ dài hạn. Bạn có thể ôn tự
            do hoặc chơi game Ghép cặp 60s để luyện phản xạ nhanh.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setPracticeAll(true);
                setCursor(0);
                setFlipped(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-[#1E1B18] font-bold text-xs transition"
            >
              <RotateCcw className="w-4 h-4 text-[#FF5A36]" />
              Ôn tự do ({learnedIds.length} từ)
            </button>
            <button
              type="button"
              onClick={() => setMode('match60s')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#FF5A36] text-white font-bold text-xs shadow-sm transition"
            >
              <Zap className="w-4 h-4 fill-current" />
              Chơi Ghép cặp 60s
            </button>
          </div>
        </div>
      ) : (
        <>
          {practiceAll && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setPracticeAll(false);
                  setCursor(0);
                  setFlipped(false);
                }}
                className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#FAF6F0] text-[#5C534A]"
              >
                Thoát ôn tự do
              </button>
            </div>
          )}

          {/* Flashcard */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="cursor-pointer rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#FF5A36]/50 shadow-sm p-6 sm:p-8 min-h-[300px] flex flex-col justify-between transition"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#6E655C]">
                Cấp độ nhớ: Box {progress.srsCards[currentVocab.id]?.box ?? 1}/5
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakChinese(currentVocab.hanzi, 0.85);
                }}
                className="p-2.5 rounded-xl bg-[#FF5A36]/12 text-[#FF5A36] hover:bg-[#FF5A36]/20 transition"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center my-6">
              <div className="font-hanzi text-6xl font-black text-[#1E1B18]">
                {currentVocab.hanzi}
              </div>
              {(progress.showPinyin || flipped) && (
                <div className="text-lg font-bold text-[#FF5A36] mt-3">{currentVocab.pinyin}</div>
              )}

              {flipped ? (
                <div className="mt-5 pt-5 border-t border-[#EFE9E0] space-y-2 animate-pop">
                  <div className="text-xl font-extrabold text-[#0F9D7A]">
                    {currentVocab.meaning}
                  </div>
                  <div className="inline-block px-3 py-0.5 rounded-full bg-[#FFB800]/15 text-[#92400E] text-xs font-bold">
                    Hán-Việt: {currentVocab.hanViet}
                  </div>
                  <p className="text-xs text-[#5C534A] pt-1">
                    {currentVocab.exampleSentence.hanzi}
                  </p>
                  <p className="text-xs text-[#8C8277]">{currentVocab.exampleSentence.meaning}</p>
                </div>
              ) : (
                <p className="text-xs text-[#8C8277] mt-6">Chạm vào thẻ để xem nghĩa &amp; mẹo nhớ</p>
              )}
            </div>

            <div className="text-center text-[11px] text-[#A0968B]">
              Thẻ {(cursor % activeQueue.length) + 1} / {activeQueue.length}
            </div>
          </div>

          {flipped && (
            <div className="grid grid-cols-2 gap-3 animate-pop">
              <button
                type="button"
                onClick={() => handleRate(false)}
                className="py-3.5 px-4 rounded-2xl bg-[#EF4444]/10 hover:bg-[#EF4444]/18 text-[#DC2626] font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4" />
                Quên rồi (Ôn lại)
              </button>
              <button
                type="button"
                onClick={() => handleRate(true)}
                className="py-3.5 px-4 rounded-2xl bg-[#0F9D7A] hover:bg-[#0D8A6B] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#0F9D7A]/20 transition"
              >
                <Check className="w-4 h-4" />
                Đã nhớ! (+5 XP)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
