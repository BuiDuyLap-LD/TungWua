import React from 'react';
import { Volume2, X } from 'lucide-react';
import { speakChinese } from '../../core/utils/speech';

interface ToneGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TONES = [
  {
    number: 1,
    name: 'Thanh 1 (ā)',
    sample: '妈',
    pinyin: 'mā (mẹ)',
    vietAnalogy: 'Đọc cao, ngang và kéo dài đều, giống thanh ngang nhưng cao hơn một chút.',
    color: '#FF5A36',
    path: 'M 10 20 L 90 20'
  },
  {
    number: 2,
    name: 'Thanh 2 (á)',
    sample: '麻',
    pinyin: 'má (vừng/tê)',
    vietAnalogy: 'Đọc vút lên từ trung bình lên cao, rất giống dấu Sắc (´) trong tiếng Việt.',
    color: '#0F9D7A',
    path: 'M 10 60 Q 50 45 90 20'
  },
  {
    number: 3,
    name: 'Thanh 3 (ǎ)',
    sample: '马',
    pinyin: 'mǎ (con ngựa)',
    vietAnalogy: 'Hạ giọng trầm xuống rồi hơi nhích lên, giống dấu Hỏi (?) nhưng nặng ở đáy.',
    color: '#7C3AED',
    path: 'M 10 50 Q 45 85 90 42'
  },
  {
    number: 4,
    name: 'Thanh 4 (à)',
    sample: '骂',
    pinyin: 'mà (mắng)',
    vietAnalogy: 'Rơi nhanh, mạnh và dứt khoát từ cao xuống thấp, gần như dấu Nặng (.) nhưng bắt đầu cao.',
    color: '#D97706',
    path: 'M 10 18 L 90 80'
  }
];

export const ToneGuideModal: React.FC<ToneGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl bg-[#FFFDF9] border border-[#E7E0D6] shadow-2xl overflow-hidden animate-pop">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EFE9E0] bg-white">
          <div>
            <h2 className="text-lg font-extrabold text-[#1E1B18]">4 Thanh Điệu Tiếng Trung</h2>
            <p className="text-xs text-[#6E655C]">Đối chiếu trực tiếp với thanh điệu tiếng Việt</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5EFE6] text-[#5C534A] transition"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3 max-h-[75vh] overflow-y-auto">
          {TONES.map((tone) => (
            <div
              key={tone.number}
              className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-[#EFE9E0] shadow-xs"
            >
              <div className="w-20 h-16 shrink-0 rounded-xl bg-[#FAF6F0] flex items-center justify-center p-2">
                <svg viewBox="0 0 100 95" className="w-full h-full">
                  <line x1="8" y1="20" x2="92" y2="20" stroke="#E7E0D6" strokeWidth="1" />
                  <line x1="8" y1="50" x2="92" y2="50" stroke="#E7E0D6" strokeWidth="1" />
                  <line x1="8" y1="80" x2="92" y2="80" stroke="#E7E0D6" strokeWidth="1" />
                  <path
                    d={tone.path}
                    fill="none"
                    stroke={tone.color}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm" style={{ color: tone.color }}>
                    {tone.name}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF6F0] text-[#5C534A] font-medium">
                    {tone.sample} • {tone.pinyin}
                  </span>
                </div>
                <p className="text-xs text-[#5C534A] mt-1 leading-relaxed">{tone.vietAnalogy}</p>
              </div>

              <button
                type="button"
                onClick={() => speakChinese(tone.sample, 0.8)}
                className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-[#FAF6F0] hover:bg-[#FF5A36]/12 text-[#FF5A36] transition"
                title="Nghe phát âm mẫu"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
