import { QuizQuestion, VocabItem } from '../types/curriculum';

const TONE_VOWELS: Record<string, [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
};

const CHAR_TO_BASE: Record<string, string> = {};
for (const [base, forms] of Object.entries(TONE_VOWELS)) {
  for (const f of forms) {
    CHAR_TO_BASE[f] = base;
  }
}

function generateToneVariants(pinyin: string): string[] {
  const firstSyllable = pinyin.trim().split(/\s+/)[0];
  let targetIdx = -1;
  let baseVowel = '';

  for (let i = 0; i < firstSyllable.length; i++) {
    const ch = firstSyllable[i].toLowerCase();
    if (CHAR_TO_BASE[ch]) {
      targetIdx = i;
      baseVowel = CHAR_TO_BASE[ch];
      break;
    }
  }

  if (targetIdx === -1 || !TONE_VOWELS[baseVowel]) {
    return [];
  }

  const variants = TONE_VOWELS[baseVowel].map((tonedChar) => {
    const replaced =
      firstSyllable.slice(0, targetIdx) + tonedChar + firstSyllable.slice(targetIdx + 1);
    return pinyin.includes(' ')
      ? `${replaced} ${pinyin.split(/\s+/).slice(1).join(' ')}`
      : replaced;
  });

  // Deduplicate and ensure the exact original pinyin is present
  const set = new Set<string>([pinyin, ...variants]);
  return Array.from(set).slice(0, 4);
}

/**
 * Generates a Tone & Pinyin discrimination quiz question from the lesson's vocabulary.
 */
export function buildToneDrillQuestion(vocabList: VocabItem[]): QuizQuestion | null {
  for (const item of vocabList) {
    const options = generateToneVariants(item.pinyin);
    if (options.length === 4) {
      // Deterministic shuffle based on word length
      const rotated = [...options].sort((a, b) => a.localeCompare(b));
      return {
        id: `tone-${item.id}`,
        type: 'listen_choose',
        prompt: `Nghe kỹ thanh điệu và chọn đúng Pinyin của "${item.hanzi}" (${item.meaning}):`,
        audioText: item.hanzi,
        options: rotated,
        correctAnswer: item.pinyin,
        explanation: `Đáp án chuẩn là "${item.pinyin}" (thanh ${item.tonePattern.join(' - ')}).`
      };
    }
  }
  return null;
}
