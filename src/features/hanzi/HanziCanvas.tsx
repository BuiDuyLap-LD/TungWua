import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { CheckCircle2, Eye, EyeOff, Play, RotateCcw, Sparkles } from 'lucide-react';

interface HanziCanvasProps {
  character: string;
  size?: number;
  onDrawComplete?: () => void;
}

export const HanziCanvas: React.FC<HanziCanvasProps> = ({
  character,
  size = 240,
  onDrawComplete
}) => {
  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  const [showOutline, setShowOutline] = useState(true);
  const [mode, setMode] = useState<'animating' | 'quiz' | 'completed' | 'fallback'>('quiz');
  const [statusText, setStatusText] = useState<string>('Đang tải thứ tự nét...');
  const [mistakes, setMistakes] = useState<number>(0);

  // Fallback freehand canvas refs (used only if offline and stroke data is unavailable)
  const fallbackCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startQuiz = (writer: HanziWriter) => {
    setMode('quiz');
    setMistakes(0);
    setStatusText('Viết theo thứ tự từng nét trong ô');
    writer.quiz({
      onMistake: (strokeData) => {
        setMistakes(strokeData.totalMistakes);
        setStatusText(`Sai nhẹ ở nét ${strokeData.strokeNum + 1} — thử lại nhé!`);
      },
      onCorrectStroke: (strokeData) => {
        const remaining = strokeData.strokesRemaining;
        if (remaining > 0) {
          setStatusText(`Chuẩn rồi! Còn ${remaining} nét nữa`);
        }
      },
      onComplete: (summaryData) => {
        setMode('completed');
        setMistakes(summaryData.totalMistakes);
        setStatusText(
          summaryData.totalMistakes === 0
            ? 'Hoàn hảo! Đúng 100% thứ tự nét 🎉'
            : `Hoàn thành! (${summaryData.totalMistakes} lần nhầm nét)`
        );
        onDrawComplete?.();
      }
    });
  };

  useEffect(() => {
    const container = writerContainerRef.current;
    if (!container) return;

    container.innerHTML = '';
    writerRef.current = null;
    setMistakes(0);
    setStatusText('Đang tải thứ tự nét...');

    let cancelled = false;

    const writer = HanziWriter.create(container, character, {
      width: size,
      height: size,
      padding: 14,
      showOutline,
      showCharacter: false,
      strokeAnimationSpeed: 1.1,
      delayBetweenStrokes: 200,
      strokeColor: '#1E1B18',
      radicalColor: '#FF5A36',
      outlineColor: '#E5DDD3',
      highlightColor: '#FF5A36',
      drawingColor: '#1E1B18',
      drawingWidth: 16,
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onLoadCharDataSuccess: () => {
        if (cancelled) return;
        setMode('animating');
        setStatusText('Đang minh họa thứ tự nét chuẩn...');
        writer.animateCharacter({
          onComplete: () => {
            if (cancelled) return;
            startQuiz(writer);
          }
        });
      },
      onLoadCharDataError: () => {
        if (cancelled) return;
        setMode('fallback');
        setStatusText('Chế độ viết tự do (chưa tải được dữ liệu nét)');
      }
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      writerRef.current = null;
      if (container) {
        container.innerHTML = '';
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character, size]);

  const handleToggleOutline = () => {
    const next = !showOutline;
    setShowOutline(next);
    if (writerRef.current) {
      if (next) writerRef.current.showOutline();
      else writerRef.current.hideOutline();
    }
  };

  const handleReplayAnimation = () => {
    const writer = writerRef.current;
    if (!writer) return;
    writer.cancelQuiz();
    setMode('animating');
    setStatusText('Đang minh họa thứ tự nét chuẩn...');
    writer.animateCharacter({
      onComplete: () => {
        startQuiz(writer);
      }
    });
  };

  const handleRestartQuiz = () => {
    const writer = writerRef.current;
    if (writer) {
      writer.cancelQuiz();
      startQuiz(writer);
      return;
    }
    const canvas = fallbackCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // Fallback freehand handlers
  const getFallbackPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = fallbackCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Status Pill */}
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
          mode === 'completed'
            ? 'bg-[#0F9D7A]/12 text-[#0F9D7A]'
            : mode === 'animating'
            ? 'bg-[#FF5A36]/12 text-[#FF5A36]'
            : 'bg-[#FAF6F0] text-[#5C534A]'
        }`}
      >
        {mode === 'completed' ? (
          <CheckCircle2 className="w-3.5 h-3.5" />
        ) : (
          <Sparkles className="w-3.5 h-3.5" />
        )}
        <span>{statusText}</span>
      </div>

      {/* 米字格 (Mi-zi-ge) Drawing Box */}
      <div
        className="relative rounded-2xl border-2 border-[#E7E0D6] bg-white shadow-sm overflow-hidden select-none touch-none"
        style={{ width: size, height: size }}
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
        >
          <line x1="50" y1="0" x2="50" y2="100" stroke="#F0E9DF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#F0E9DF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="#F5EFE6" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="#F5EFE6" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {mode !== 'fallback' ? (
          <div ref={writerContainerRef} className="relative z-10 w-full h-full" />
        ) : (
          <>
            {showOutline && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span
                  className="font-hanzi text-[#1E1B18]/12 leading-none"
                  style={{ fontSize: size * 0.72 }}
                >
                  {character}
                </span>
              </div>
            )}
            <canvas
              ref={fallbackCanvasRef}
              width={size * 2}
              height={size * 2}
              onPointerDown={(e) => {
                const canvas = fallbackCanvasRef.current;
                if (!canvas) return;
                canvas.setPointerCapture(e.pointerId);
                const ctx = canvas.getContext('2d');
                if (!ctx) return;
                const { x, y } = getFallbackPos(e);
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineWidth = 14;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.strokeStyle = '#1E1B18';
                setIsDrawing(true);
              }}
              onPointerMove={(e) => {
                if (!isDrawing) return;
                const ctx = fallbackCanvasRef.current?.getContext('2d');
                if (!ctx) return;
                const { x, y } = getFallbackPos(e);
                ctx.lineTo(x, y);
                ctx.stroke();
              }}
              onPointerUp={() => {
                if (!isDrawing) return;
                setIsDrawing(false);
                onDrawComplete?.();
              }}
              className="relative z-10 w-full h-full cursor-crosshair"
            />
          </>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {mode !== 'fallback' && (
          <button
            type="button"
            onClick={handleReplayAnimation}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FF5A36]/12 text-[#FF5A36] hover:bg-[#FF5A36]/20 transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Xem nét mẫu
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleOutline}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5EFE6] text-[#5C534A] hover:bg-[#EBE2D5] transition"
        >
          {showOutline ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showOutline ? 'Ẩn chữ mẫu' : 'Hiện chữ mẫu'}
        </button>

        <button
          type="button"
          onClick={handleRestartQuiz}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5EFE6] text-[#5C534A] hover:bg-[#EBE2D5] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Viết lại
        </button>

        {mistakes > 0 && mode !== 'completed' && (
          <span className="text-[11px] font-semibold text-[#8C8277]">Nhầm: {mistakes}</span>
        )}
      </div>
    </div>
  );
};
