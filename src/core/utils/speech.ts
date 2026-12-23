/**
 * Pronounces Mandarin Chinese text using the browser's Web Speech API.
 * Falls back gracefully if speechSynthesis is unavailable.
 */
export function speakChinese(text: string, rate = 0.88): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = rate;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => v.lang === 'zh-CN' && v.localService) ||
        voices.find((v) => v.lang.startsWith('zh-CN')) ||
        voices.find((v) => v.lang.startsWith('zh'));

      if (zhVoice) {
        utterance.voice = zhVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    } catch {
      resolve();
    }
  });
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResult {
  0: SpeechRecognitionAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function listenChineseSpeech(): Promise<{ transcript: string; error?: string }> {
  return new Promise((resolve) => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      resolve({ transcript: '', error: 'Trình duyệt chưa hỗ trợ nhận diện giọng nói.' });
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = 'zh-CN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      let settled = false;

      recognition.onresult = (event) => {
        if (settled) return;
        settled = true;
        const transcript = event.results?.[0]?.[0]?.transcript ?? '';
        resolve({ transcript });
      };

      recognition.onerror = (event) => {
        if (settled) return;
        settled = true;
        const errMap: Record<string, string> = {
          'not-allowed': 'Bạn chưa cấp quyền sử dụng micro.',
          'no-speech': 'Chưa nghe thấy giọng nói, hãy thử nói gần micro hơn.',
          network: 'Lỗi mạng khi nhận diện giọng nói.'
        };
        resolve({
          transcript: '',
          error: errMap[event.error] || `Không nhận diện được (${event.error}).`
        });
      };

      recognition.onend = () => {
        if (!settled) {
          settled = true;
          resolve({ transcript: '', error: 'Chưa thu được âm thanh, hãy thử lại.' });
        }
      };

      recognition.start();
    } catch {
      resolve({ transcript: '', error: 'Không thể khởi động micro.' });
    }
  });
}

function stripPunctuation(text: string): string {
  return text.replace(/[，。！？、；：“”‘’（）\s,.!?;:'"()-]/g, '');
}

/**
 * Computes character-overlap match percentage (0-100) between target and spoken Chinese.
 */
export function scoreChineseSpeech(target: string, spoken: string): number {
  const cleanTarget = Array.from(stripPunctuation(target));
  const cleanSpoken = Array.from(stripPunctuation(spoken));
  if (cleanTarget.length === 0 || cleanSpoken.length === 0) return 0;

  let matched = 0;
  const spokenPool = [...cleanSpoken];
  for (const ch of cleanTarget) {
    const idx = spokenPool.indexOf(ch);
    if (idx !== -1) {
      matched += 1;
      spokenPool.splice(idx, 1);
    }
  }
  return Math.round((matched / cleanTarget.length) * 100);
}
