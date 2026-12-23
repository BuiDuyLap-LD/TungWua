import { Lesson, Stage, VocabItem } from '../types/curriculum';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: 'gemini' | 'local';
  timestamp: number;
}

const GEMINI_KEY_STORAGE = 'hanngugo_gemini_key_v1';

export function getSavedGeminiKey(): string {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (envKey && !envKey.includes('your-gemini-key')) return envKey.trim();
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim();
  } catch {
    return '';
  }
}

export function saveGeminiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(GEMINI_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
  } catch {
    // Ignore storage errors
  }
}

function buildProjectSystemPrompt(
  stages: Stage[],
  lessons: Lesson[],
  vocabBank: Record<string, VocabItem>
): string {
  const stageSummary = stages.map((s) => `- ${s.title}: ${s.description}`).join('\n');
  const lessonSummary = lessons
    .map((l) => `- Bài ${l.order}: ${l.title} (${l.subtitle}) — ${l.vocabIds.length} từ`)
    .join('\n');
  const vocabSummary = Object.values(vocabBank)
    .map(
      (v) =>
        `${v.hanzi} (${v.pinyin} | HV: ${v.hanViet}) = ${v.meaning}. Mẹo: ${v.memoryTip}`
    )
    .join('\n');

  return `Bạn là Trợ lý AI của ứng dụng HánNgữGo — Web App / PWA học tiếng Trung giao tiếp đời sống cho người Việt mới bắt đầu.
Nhiệm vụ của bạn:
1. Giải đáp mọi câu hỏi xoay quanh dự án HánNgữGo: lộ trình học, cách dùng các tính năng (Trang chủ, Lộ trình, Ôn tập SRS, Luyện viết chữ Hán trên ô Mễ tự cách, Bảng 4 thanh điệu, Bật/tắt Pinyin, Đăng nhập Google & đồng bộ Supabase, Cài PWA).
2. Giải thích từ vựng, phát âm, thanh điệu, âm Hán-Việt, chiết tự bộ thủ và đặt câu ví dụ đời sống cho người mới.
3. Trả lời bằng tiếng Việt thân thiện, ngắn gọn, dễ hiểu, có cấu trúc rõ ràng. Nếu ngoài phạm vi tiếng Trung và dự án HánNgữGo, khéo léo hướng người dùng quay lại chủ đề học tập/dự án.

Thông tin hiện tại trong dự án:
[CÁC CHẶNG HỌC]
${stageSummary}

[DANH SÁCH BÀI HỌC]
${lessonSummary}

[KHO TỪ VỰNG HIỆN CÓ]
${vocabSummary}`;
}

function localProjectFallback(
  question: string,
  stages: Stage[],
  lessons: Lesson[],
  vocabBank: Record<string, VocabItem>
): string {
  const q = question.toLowerCase().trim();
  const vocabList = Object.values(vocabBank);

  // 1. Check if user asks about a specific word in vocabBank
  const matchedVocab = vocabList.find(
    (v) =>
      q.includes(v.hanzi) ||
      q.includes(v.meaning.toLowerCase()) ||
      q.includes(v.hanViet.toLowerCase()) ||
      q.includes(v.pinyin.toLowerCase().replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, (c) => {
        const map: Record<string, string> = {
          ā: 'a', á: 'a', ǎ: 'a', à: 'a',
          ē: 'e', é: 'e', ě: 'e', è: 'e',
          ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
          ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
          ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
          ǖ: 'u', ǘ: 'u', ǚ: 'u', ǜ: 'u'
        };
        return map[c] || c;
      }))
  );

  if (matchedVocab) {
    const radicals = matchedVocab.radicals
      .map((r) => `${r.char} (${r.name}: ${r.meaning})`)
      .join(', ');
    return `Từ **${matchedVocab.hanzi}** (${matchedVocab.pinyin}):
• **Nghĩa:** ${matchedVocab.meaning}
• **Âm Hán-Việt:** ${matchedVocab.hanViet}
• **Bộ thủ:** ${radicals}
• **Mẹo nhớ:** ${matchedVocab.memoryTip}
• **Ví dụ:** ${matchedVocab.exampleSentence.hanzi} — *${matchedVocab.exampleSentence.meaning}*`;
  }

  // 2. Roadmap / curriculum questions
  if (q.includes('lộ trình') || q.includes('bài học') || q.includes('chặng') || q.includes('học gì')) {
    const list = stages
      .map((s) => {
        const count = lessons.filter((l) => l.stageId === s.id).length;
        return `• **${s.title}** (${count} bài): ${s.subtitle}`;
      })
      .join('\n');
    return `Lộ trình **HánNgữGo** hiện có **${stages.length} chặng** với **${lessons.length} bài học** (${vocabList.length} từ vựng đời sống):\n${list}\n\nMỗi bài chỉ mất ~4 phút gồm 5 bước: Tình huống → Từ vựng & Hán-Việt → Tập viết → Thực hành → Thưởng XP.`;
  }

  // 3. SRS review questions
  if (q.includes('srs') || q.includes('ôn tập') || q.includes('flashcard')) {
    return `Tính năng **Ôn tập SRS** (Lặp lại ngắt quãng) tự động lưu mọi từ mới bạn học xong vào 5 cấp độ nhớ (Box 1 → 5). Từ nào bạn chọn *"Quên rồi"* sẽ quay lại sớm, từ nào *"Đã nhớ"* sẽ giãn chu kỳ ôn (4h → 1 ngày → 3 ngày → 7 ngày → 15 ngày) để nhớ lâu mà không bị ngợp.`;
  }

  // 4. Tone / Pinyin questions
  if (q.includes('thanh điệu') || q.includes('pinyin') || q.includes('phát âm')) {
    return `Tiếng Trung có **4 thanh điệu chính** (Thanh 1 ngang cao, Thanh 2 vút lên giống dấu Sắc, Thanh 3 trầm xuống rồi nhích lên giống dấu Hỏi, Thanh 4 rơi mạnh giống dấu Nặng).\n\nBạn có thể bấm nút **Bảng 4 Thanh điệu** ở Trang chủ hoặc Lộ trình để xem biểu đồ và nghe âm mẫu, hoặc bật/tắt **Pinyin** ở thanh menu trên cùng.`;
  }

  // 5. Supabase / Google / PWA questions
  if (q.includes('google') || q.includes('supabase') || q.includes('đồng bộ') || q.includes('pwa') || q.includes('cài')) {
    return `**HánNgữGo** dùng **Google OAuth (PKCE) + Supabase** để lưu riêng XP, Streak, bài đã học và kho từ SRS theo từng tài khoản. Bạn cũng có thể cài app lên màn hình chính điện thoại (Chrome Android / Safari iPhone → *"Thêm vào Màn hình chính"*) để dùng như app native.`;
  }

  return `Mình là **Trợ lý HánNgữGo**! Bạn có thể hỏi mình về:\n• **Lộ trình học** (${lessons.length} bài Tiếng Trung Đời Sống)\n• **Tra nhanh từ vựng** trong dự án (ví dụ: *"你好"*, *"trà sữa"*, *"mặc cả"*, *"bên trái"*)\n• **Cách dùng app** (Ôn tập SRS, 4 thanh điệu, Luyện viết, Đồng bộ Google/Supabase)\n\n*(Mẹo: Bấm biểu tượng ⚙️ ở góc trên khung chat để gắn Gemini API Key nếu muốn trò chuyện AI tự do nâng cao nhé!)*`;
}

export async function askProjectChatbot(
  messages: ChatMessage[],
  userQuestion: string,
  stages: Stage[],
  lessons: Lesson[],
  vocabBank: Record<string, VocabItem>
): Promise<{ reply: string; mode: 'gemini' | 'local'; errorNote?: string }> {
  const aiEndpoint = import.meta.env.VITE_AI_ENDPOINT as string | undefined;
  const geminiKey = getSavedGeminiKey();
  const systemPrompt = buildProjectSystemPrompt(stages, lessons, vocabBank);

  // 1. Custom secure backend endpoint / Supabase Edge Function if configured
  if (aiEndpoint) {
    try {
      const res = await fetch(aiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt,
          messages: messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          question: userQuestion
        })
      });
      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) return { reply: data.reply, mode: 'gemini' };
      }
    } catch {
      // Fallback below
    }
  }

  // 2. Direct Gemini API if key is provided in .env or user settings
  if (geminiKey) {
    try {
      const historyContents = messages.slice(-8).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...historyContents,
              { role: 'user', parts: [{ text: userQuestion }] }
            ],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 700
            }
          })
        }
      );

      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
        throw new Error(errData.error?.message || `HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) {
        return { reply: text, mode: 'gemini' };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối Gemini API';
      return {
        reply: localProjectFallback(userQuestion, stages, lessons, vocabBank),
        mode: 'local',
        errorNote: `Gemini API chưa phản hồi (${msg}) — đang trả lời bằng dữ liệu nội bộ.`
      };
    }
  }

  // 3. Smart project-aware local fallback
  return {
    reply: localProjectFallback(userQuestion, stages, lessons, vocabBank),
    mode: 'local'
  };
}
