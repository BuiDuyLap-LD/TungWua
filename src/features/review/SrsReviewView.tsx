import React, { useMemo, useState } from 'react';
import { Brain, Check, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { UserProgress, VocabItem } from '../../core/types/curriculum';
import { getDueSrsVocabIds } from '../../core/utils/srs';
import { speakChinese } from '../../core/utils/speech';

interface SrsReviewViewProps {
  vocabBank: Record<string, VocabItem>;
  progress: UserProgress;
  onReviewCard: (vocabId: string, remembered: boolean) => void;
}

export const SrsReviewView: React.FC<SrsReviewViewProps> = ({ vocabBank, progress, onReviewCard }) => {
  const learnedIds = Object.keys(progress.srsCards);
  const dueIds = useMemo(() => getDueSrsVocabIds(progress.srsCards), [progress.srsCards]);

  const [practiceAll, setPracticeAll] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);

  const activeQueue = practiceAll ? learnedIds : dueIds;
  const currentId = activeQueue[cursor % Math.max(1, activeQueue.length)];
  const currentVocab = currentId ? vocabBank[currentId] : undefined;

  if (learnedIds.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-[#EFE9E0] p-8 text-center space-y-3">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF5A36]/10 flex items-center justify-center text-[#FF5A36]">
          <Brain className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-extrabold text-[#1E1B18]">Kho ôn tập SRS đang trống</h2>
        <p className="text-sm text-[#5C534A] max-w-sm mx-auto">
          Hãy hoàn thành <strong>Bài 1</strong> trong mục Lộ trình để tự động thêm từ vựng vào hệ
          thống ôn tập ngắt quãng thông minh nhé!
        </p>
      </div>
    );
  }

  if (activeQueue.length === 0 || !currentVocab) {
    return (
      <div className="rounded-3xl bg-white border border-[#EFE9E0] p-8 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0F9D7A]/12 flex items-center justify-center text-[#0F9D7A]">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-extrabold text-[#1E1B18]">Bạn đã ôn xong toàn bộ từ đến hạn!</h2>
        <p className="text-sm text-[#5C534A] max-w-md mx-auto">
          Hiện có <strong>{learnedIds.length} từ</strong> trong bộ nhớ dài hạn. Hệ thống sẽ nhắc bạn
          khi từ sắp bị quên.
        </p>
        <button
          type="button"
          onClick={() => {
            setPracticeAll(true);
            setCursor(0);
            setFlipped(false);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-[#1E1B18] font-bold text-sm transition"
        >
          <RotateCcw className="w-4 h-4 text-[#FF5A36]" />
          Ôn tập tự do tất cả ({learnedIds.length} từ)
        </button>
      </div>
    );
  }

  const cardState = progress.srsCards[currentVocab.id];

  const handleRate = (remembered: boolean) => {
    onReviewCard(currentVocab.id, remembered);
    setFlipped(false);
    setCursor((c) => c + 1);
  };

  return (
    <div className="max-w-lg mx-auto space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-extrabold text-[#1E1B18]">Ôn tập thông minh (SRS)</h2>
          <p className="text-xs text-[#6E655C]">
            {practiceAll
              ? `Đang ôn tự do • ${learnedIds.length} từ đã học`
              : `Còn ${dueIds.length} từ cần ôn ngay`}
          </p>
        </div>

        {practiceAll && (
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
        )}
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="cursor-pointer rounded-3xl bg-white border-2 border-[#EFE9E0] hover:border-[#FF5A36]/50 shadow-sm p-6 sm:p-8 min-h-[300px] flex flex-col justify-between transition"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#6E655C]">
            Cấp độ nhớ: Box {cardState?.box ?? 1}/5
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
              <div className="text-xl font-extrabold text-[#0F9D7A]">{currentVocab.meaning}</div>
              <div className="inline-block px-3 py-0.5 rounded-full bg-[#FFB800]/15 text-[#92400E] text-xs font-bold">
                Hán-Việt: {currentVocab.hanViet}
              </div>
              <p className="text-xs text-[#5C534A] pt-1">{currentVocab.exampleSentence.hanzi}</p>
              <p className="text-xs text-[#8C8277]">{currentVocab.exampleSentence.meaning}</p>
            </div>
          ) : (
            <p className="text-xs text-[#8C8277] mt-6">Chạm vào thẻ để xem nghĩa & mẹo nhớ</p>
          )}
        </div>

        <div className="text-center text-[11px] text-[#A0968B]">
          Thẻ {(cursor % activeQueue.length) + 1} / {activeQueue.length}
        </div>
      </div>

      {/* Action Buttons */}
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
    </div>
  );
};
