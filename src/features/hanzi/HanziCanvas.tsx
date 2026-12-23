import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Sparkles } from 'lucide-react';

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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  useEffect(() => {
    clearCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1E1B18';
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const nextCount = strokeCount + 1;
    setStrokeCount(nextCount);
    if (nextCount >= 1 && onDrawComplete) {
      onDrawComplete();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative rounded-2xl border-2 border-[#E7E0D6] bg-white shadow-sm overflow-hidden select-none touch-none"
        style={{ width: size, height: size }}
      >
        {/* 米字格 (Mi-zi-ge) traditional grid */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
        >
          <line x1="50" y1="0" x2="50" y2="100" stroke="#F0E9DF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#F0E9DF" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="#F5EFE6" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="#F5EFE6" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {/* Faint guide character */}
        {showGuide && (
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
          ref={canvasRef}
          width={size * 2}
          height={size * 2}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 w-full h-full cursor-crosshair"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5EFE6] text-[#5C534A] hover:bg-[#EBE2D5] transition"
        >
          {showGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {showGuide ? 'Ẩn chữ mẫu' : 'Hiện chữ mẫu'}
        </button>

        <button
          type="button"
          onClick={clearCanvas}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5EFE6] text-[#5C534A] hover:bg-[#EBE2D5] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Viết lại
        </button>

        {strokeCount > 0 && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0F9D7A]/12 text-[#0F9D7A]">
            <Sparkles className="w-3 h-3" />
            {strokeCount} nét
          </span>
        )}
      </div>
    </div>
  );
};
