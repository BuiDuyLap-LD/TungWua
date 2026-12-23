import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  KeyRound,
  MessageCircle,
  RotateCcw,
  Send,
  Settings,
  Sparkles,
  X
} from 'lucide-react';
import {
  askProjectChatbot,
  ChatMessage,
  getSavedGeminiKey,
  saveGeminiKey
} from '../../core/api/aiChatService';
import { Lesson, Stage, VocabItem } from '../../core/types/curriculum';

interface AiChatbotWidgetProps {
  stages: Stage[];
  lessons: Lesson[];
  vocabBank: Record<string, VocabItem>;
}

const QUICK_PROMPTS = [
  'Lộ trình học gồm những gì?',
  'Giải thích từ 奶茶 (trà sữa)',
  'Ôn tập SRS hoạt động thế nào?',
  'Mẹo nhớ 4 thanh điệu?'
];

function renderFormattedText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, idx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={idx} className="font-bold">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </p>
    );
  });
}

export const AiChatbotWidget: React.FC<AiChatbotWidgetProps> = ({
  stages,
  lessons,
  vocabBank
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => getSavedGeminiKey());
  const [hasKey, setHasKey] = useState(() => Boolean(getSavedGeminiKey()));

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      mode: getSavedGeminiKey() ? 'gemini' : 'local',
      timestamp: Date.now(),
      content:
        'Chào bạn! Mình là **Trợ lý AI HánNgữGo**. Bạn muốn hỏi về lộ trình học, tra từ vựng/Hán-Việt hay cách dùng các tính năng trong app?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  const handleSend = async (textToSend?: string) => {
    const q = (textToSend ?? input).trim();
    if (!q || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: q,
      timestamp: Date.now()
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textToSend) setInput('');
    setLoading(true);

    const res = await askProjectChatbot(messages, q, stages, lessons, vocabBank);
    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: res.errorNote ? `${res.reply}\n\n_${res.errorNote}_` : res.reply,
      mode: res.mode,
      timestamp: Date.now()
    };

    setMessages([...nextHistory, botMsg]);
    setLoading(false);
  };

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    saveGeminiKey(apiKeyInput);
    setHasKey(Boolean(apiKeyInput.trim()));
    setShowSettings(false);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        mode: hasKey ? 'gemini' : 'local',
        timestamp: Date.now(),
        content: 'Đã làm mới cuộc trò chuyện! Bạn cần mình hỗ trợ gì về dự án **HánNgữGo**?'
      }
    ]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#1E1B18] to-[#3B332C] text-white font-bold text-xs sm:text-sm shadow-xl shadow-black/20 hover:scale-[1.03] active:scale-[0.98] transition"
          aria-label="Mở Trợ lý AI HánNgữGo"
        >
          <span className="w-6 h-6 rounded-full bg-[#FF5A36] flex items-center justify-center">
            <MessageCircle className="w-3.5 h-3.5 text-white" />
          </span>
          <span className="hidden sm:inline">Hỏi Trợ lý AI</span>
        </button>
      )}

      {/* Side Chatbot Panel */}
      {isOpen && (
        <aside className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[390px] h-[min(580px,calc(100vh-7rem))] rounded-3xl bg-[#FFFDF9] border border-[#E7E0D6] shadow-2xl flex flex-col overflow-hidden animate-pop">
          {/* Header */}
          <div className="px-4 py-3 bg-[#1E1B18] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold truncate flex items-center gap-1.5">
                  Trợ lý HánNgữGo
                  <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
                </div>
                <div className="text-[10px] text-white/75">
                  {hasKey ? 'Chế độ Gemini AI' : 'Chế độ Tra cứu Dự án'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowSettings((s) => !s)}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition"
                title="Cài đặt Gemini API Key"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetChat}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition"
                title="Làm mới hội thoại"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Optional Gemini Key Settings Drawer */}
          {showSettings && (
            <form
              onSubmit={handleSaveKey}
              className="p-3.5 bg-[#FAF6F0] border-b border-[#EFE9E0] space-y-2 animate-pop"
            >
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E1B18]">
                <KeyRound className="w-3.5 h-3.5 text-[#FF5A36]" />
                Cấu hình Gemini API Key (tùy chọn)
              </div>
              <p className="text-[11px] text-[#6E655C] leading-relaxed">
                Key chỉ lưu cục bộ trên trình duyệt của bạn để gọi Gemini AI trực tiếp. Nếu để trống,
                trợ lý vẫn trả lời theo dữ liệu dự án.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="AIzaSy..."
                  className="flex-1 px-3 py-1.5 rounded-xl border border-[#E7E0D6] bg-white text-xs focus:outline-none focus:border-[#FF5A36]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-[#0F9D7A] text-white text-xs font-bold"
                >
                  Lưu
                </button>
              </div>
            </form>
          )}

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#FF5A36] text-white rounded-br-xs'
                      : 'bg-white border border-[#EFE9E0] text-[#1E1B18] rounded-bl-xs shadow-2xs'
                  }`}
                >
                  {renderFormattedText(msg.content)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-xs px-4 py-2.5 bg-white border border-[#EFE9E0] text-xs text-[#6E655C]">
                  Đang suy nghĩ...
                </div>
              </div>
            )}

            {/* Quick prompts when conversation is fresh */}
            {messages.length <= 1 && !loading && (
              <div className="pt-2 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#8C8277]">
                  Gợi ý câu hỏi nhanh
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-left text-[11px] font-semibold px-3 py-1.5 rounded-xl bg-white border border-[#EFE9E0] hover:border-[#FF5A36] text-[#5C534A] hover:text-[#FF5A36] transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-[#EFE9E0] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về lộ trình, từ vựng, cách dùng app..."
              className="flex-1 px-3.5 py-2.5 rounded-2xl bg-[#FAF6F0] border border-transparent focus:border-[#FF5A36] focus:bg-white text-xs sm:text-sm focus:outline-none transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-2xl bg-[#FF5A36] hover:bg-[#E63E21] disabled:bg-[#D6CFC5] text-white flex items-center justify-center shrink-0 transition"
              aria-label="Gửi tin nhắn"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
