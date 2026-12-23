import React, { useState } from 'react';
import { Lightbulb, Volume2 } from 'lucide-react';
import { VocabItem } from '../../core/types/curriculum';
import { speakChinese } from '../../core/utils/speech';
import { HanziCanvas } from './HanziCanvas';

interface HanziLabViewProps {
  vocabBank: Record<string, VocabItem>;
}

export const HanziLabView: React.FC<HanziLabViewProps> = ({ vocabBank }) => {
  const vocabList = Object.values(vocabBank);
  const [selectedId, setSelectedId] = useState<string>(vocabList[0]?.id ?? '');
  const current = vocabBank[selectedId] || vocabList[0];

  const chars = Array.from(current.hanzi);
  const [activeCharIdx, setActiveCharIdx] = useState(0);
  const targetChar = chars[activeCharIdx] || chars[0];

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h2 className="text-lg font-extrabold text-[#1E1B18]">Phòng Luyện Viết & Bộ Thủ</h2>
        <p className="text-xs text-[#6E655C]">
          Chọn từ bất kỳ để xem chiết tự bộ thủ, âm Hán-Việt và tập viết trên ô Mễ tự cách
        </p>
      </div>

      {/* Word selector chips */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {vocabList.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedId(item.id);
              setActiveCharIdx(0);
            }}
            className={`shrink-0 px-3.5 py-2 rounded-2xl border-2 text-left transition ${
              item.id === current.id
                ? 'border-[#FF5A36] bg-[#FF5A36]/10'
                : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8]'
            }`}
          >
            <div className="font-hanzi text-lg font-bold text-[#1E1B18]">{item.hanzi}</div>
            <div className="text-[11px] font-semibold text-[#6E655C]">{item.meaning}</div>
          </button>
        ))}
      </div>

      {/* Main Lab Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        <div className="rounded-3xl bg-white border border-[#EFE9E0] p-5 flex flex-col items-center space-y-4">
          {chars.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#6E655C]">Chọn chữ để viết:</span>
              {chars.map((ch, idx) => (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  onClick={() => setActiveCharIdx(idx)}
                  className={`font-hanzi w-10 h-10 rounded-xl font-bold text-lg border-2 transition ${
                    idx === activeCharIdx
                      ? 'border-[#FF5A36] bg-[#FF5A36]/10 text-[#FF5A36]'
                      : 'border-[#EFE9E0] text-[#1E1B18]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          )}

          <HanziCanvas character={targetChar} size={250} />
        </div>

        <div className="rounded-3xl bg-white border border-[#EFE9E0] p-5 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-hanzi text-4xl font-black text-[#1E1B18]">{current.hanzi}</div>
              <div className="text-base font-bold text-[#FF5A36] mt-1">{current.pinyin}</div>
              <div className="text-lg font-extrabold text-[#1E1B18] mt-0.5">{current.meaning}</div>
            </div>
            <button
              type="button"
              onClick={() => speakChinese(current.hanzi, 0.85)}
              className="w-11 h-11 rounded-2xl bg-[#FF5A36]/12 text-[#FF5A36] flex items-center justify-center hover:bg-[#FF5A36]/20 transition"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-[#FFB800]/18 text-[#92400E] text-xs font-extrabold">
              Hán-Việt: {current.hanViet}
            </span>
            {current.radicals.map((r, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#EFE9E0] text-xs font-semibold text-[#5C534A]"
              >
                <span className="font-hanzi font-bold text-[#1E1B18]">{r.char}</span> ({r.name}:{' '}
                {r.meaning})
              </span>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0F9D7A]/8 border border-[#0F9D7A]/20 p-4 flex gap-3">
            <Lightbulb className="w-5 h-5 text-[#0F9D7A] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#1E1B18] leading-relaxed">
              {current.memoryTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
