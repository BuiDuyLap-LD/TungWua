import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Lightbulb,
  Mic,
  Sparkles,
  Volume2,
  X,
  XCircle
} from 'lucide-react';
import { LESSON_GRAMMAR } from '../../core/data/grammarNotes';
import { Lesson, VocabItem } from '../../core/types/curriculum';
import {
  isSpeechRecognitionSupported,
  listenChineseSpeech,
  scoreChineseSpeech,
  speakChinese
} from '../../core/utils/speech';
import { buildToneDrillQuestion } from '../../core/utils/toneDrill';
import { HanziCanvas } from '../hanzi/HanziCanvas';

interface LessonEngineProps {
  lesson: Lesson;
  vocabBank: Record<string, VocabItem>;
  showPinyin: boolean;
  onClose: () => void;
  onCompleteLesson: (lesson: Lesson) => void;
}

export const LessonEngine: React.FC<LessonEngineProps> = ({
  lesson,
  vocabBank,
  showPinyin,
  onClose,
  onCompleteLesson
}) => {
  // Steps: 0 = Situation & Grammar, 1 = Vocab, 2 = Write Hanzi, 3 = Quiz + Tone Drill, 4 = Speaking, 5 = Celebration
  const [step, setStep] = useState<number>(0);
  const [vocabIdx, setVocabIdx] = useState(0);
  const [writeIdx, setWriteIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);

  // Quiz state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [builtTiles, setBuiltTiles] = useState<string[]>([]);
  const [quizChecked, setQuizChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Speaking state
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState<string>('');
  const [speechScore, setSpeechScore] = useState<number | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);

  const vocabList = useMemo(
    () => lesson.vocabIds.map((id) => vocabBank[id]).filter(Boolean),
    [lesson.vocabIds, vocabBank]
  );

  const allQuizzes = useMemo(() => {
    const toneQ = buildToneDrillQuestion(vocabList);
    return toneQ ? [...lesson.quizzes, toneQ] : lesson.quizzes;
  }, [lesson.quizzes, vocabList]);

  const grammarNote = LESSON_GRAMMAR[lesson.id];
  const currentVocab = vocabList[vocabIdx];
  const currentWriteChar = lesson.writeTargetHanzi[writeIdx] || '好';
  const currentQuiz = allQuizzes[quizIdx];
  const speakingTarget = lesson.dialogue[lesson.dialogue.length - 1] || lesson.dialogue[0];

  const totalSteps = 6;
  const progressPct = Math.round(((step + 1) / totalSteps) * 100);

  const resetQuizState = () => {
    setSelectedOption(null);
    setBuiltTiles([]);
    setQuizChecked(false);
    setIsCorrect(false);
  };

  const handleCheckQuiz = () => {
    if (!currentQuiz) return;
    let userAnswer = '';
    if (currentQuiz.type === 'sentence_build') {
      userAnswer = builtTiles.join(' ');
    } else {
      userAnswer = selectedOption ?? '';
    }
    const ok = userAnswer.trim() === currentQuiz.correctAnswer.trim();
    setIsCorrect(ok);
    setQuizChecked(true);
  };

  const handleNextQuiz = () => {
    if (quizIdx + 1 < allQuizzes.length) {
      setQuizIdx((i) => i + 1);
      resetQuizState();
    } else {
      setStep(4);
    }
  };

  const handleStartSpeaking = async () => {
    if (isListening || !speakingTarget) return;
    setIsListening(true);
    setSpeechError(null);
    setSpokenText('');
    setSpeechScore(null);

    const res = await listenChineseSpeech();
    setIsListening(false);

    if (res.error) {
      setSpeechError(res.error);
      return;
    }

    setSpokenText(res.transcript);
    setSpeechScore(scoreChineseSpeech(speakingTarget.hanzi, res.transcript));
  };

  const handleFinishLesson = () => {
    setStep(5);
    onCompleteLesson(lesson);
  };

  const stepLabels = [
    'Tình huống & Ngữ pháp',
    'Từ vựng & Hán-Việt',
    'Tập viết chữ Hán',
    'Thực hành & Thanh điệu',
    'Luyện nói',
    'Hoàn thành'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#FFFDF9] flex flex-col">
      {/* Top Header */}
      <header className="px-4 py-3 border-b border-[#EFE9E0] bg-white flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#FAF6F0] text-[#5C534A] transition"
          aria-label="Thoát bài học"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#6E655C] mb-1">
            <span>
              Bài {lesson.order}: {stepLabels[step]}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#F5EFE6] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#0F9D7A] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FFB800]/15 text-[#B45309]">
          +{lesson.xpReward} XP
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-xl mx-auto">
          {/* STEP 0: SITUATION DIALOGUE + GRAMMAR PATTERN */}
          {step === 0 && (
            <div className="space-y-5 animate-pop">
              <div className="rounded-3xl bg-gradient-to-br from-[#FF5A36]/10 to-[#FFB800]/10 border border-[#EFE9E0] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Bước 1 • Tình huống thực tế
                </div>
                <h2 className="text-xl font-extrabold text-[#1E1B18] mt-1">
                  {lesson.icon} {lesson.situationTitle}
                </h2>
                <p className="text-sm text-[#5C534A] mt-1.5 leading-relaxed">
                  {lesson.situationContext}
                </p>
              </div>

              <div className="space-y-3">
                {lesson.dialogue.map((line, i) => (
                  <div
                    key={i}
                    className={`flex ${line.speaker === 'A' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl p-4 border shadow-xs ${
                        line.speaker === 'A'
                          ? 'bg-white border-[#EFE9E0] rounded-tl-xs'
                          : 'bg-[#0F9D7A]/8 border-[#0F9D7A]/25 rounded-tr-xs'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <span className="text-[11px] font-bold text-[#7A7066]">
                          {line.speakerName}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => speakChinese(line.hanzi, 0.85)}
                            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#FAF6F0] hover:bg-[#FF5A36]/15 text-[#FF5A36] transition"
                            title="Nghe tốc độ thường"
                            aria-label="Nghe câu thoại"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakChinese(line.hanzi, 0.58)}
                            className="min-h-[40px] px-2.5 rounded-xl bg-[#FAF6F0] hover:bg-[#FF5A36]/15 text-[11px] font-bold text-[#5C534A] transition"
                            title="Nghe chậm"
                          >
                            0.6x
                          </button>
                        </div>
                      </div>
                      <div className="font-hanzi text-xl font-bold text-[#1E1B18]">
                        {line.hanzi}
                      </div>
                      {showPinyin && (
                        <div className="text-xs font-semibold text-[#FF5A36] mt-0.5">
                          {line.pinyin}
                        </div>
                      )}
                      <div className="text-sm text-[#5C534A] mt-1">{line.meaning}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Grammar / Sentence Pattern Card */}
              {grammarNote && (
                <div className="rounded-3xl bg-white border-2 border-[#0F9D7A]/25 p-5 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F9D7A]">
                    <BookOpenCheck className="w-4 h-4" />
                    Mẫu câu &amp; Ngữ pháp cốt lõi
                  </div>
                  <h3 className="text-base font-extrabold text-[#1E1B18]">{grammarNote.title}</h3>
                  <div className="rounded-2xl bg-[#0F9D7A]/8 px-4 py-2.5 font-bold text-sm text-[#065F46]">
                    {grammarNote.formula}
                  </div>
                  <p className="text-xs text-[#5C534A] leading-relaxed">
                    {grammarNote.explanation}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {grammarNote.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#FAF6F0] p-3 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-hanzi text-sm font-bold text-[#1E1B18]">
                            {ex.hanzi}
                          </div>
                          {showPinyin && (
                            <div className="text-[11px] font-semibold text-[#FF5A36]">
                              {ex.pinyin}
                            </div>
                          )}
                          <div className="text-[11px] text-[#5C534A]">{ex.meaning}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakChinese(ex.hanzi, 0.85)}
                          className="p-2 rounded-xl bg-white text-[#FF5A36] shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 1: VOCAB + HAN-VIET + RADICALS */}
          {step === 1 && currentVocab && (
            <div className="space-y-4 animate-pop">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Bước 2 • Từ vựng &amp; Cầu nối Hán-Việt ({vocabIdx + 1}/{vocabList.length})
                </span>
              </div>

              <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-6 shadow-sm space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-hanzi text-5xl font-black text-[#1E1B18] tracking-wide">
                      {currentVocab.hanzi}
                    </div>
                    {showPinyin && (
                      <div className="text-lg font-bold text-[#FF5A36] mt-2">
                        {currentVocab.pinyin}
                      </div>
                    )}
                    <div className="text-xl font-extrabold text-[#1E1B18] mt-1">
                      {currentVocab.meaning}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(currentVocab.hanzi, 0.85)}
                      className="w-12 h-12 rounded-2xl bg-[#FF5A36]/12 hover:bg-[#FF5A36]/20 text-[#FF5A36] flex items-center justify-center transition"
                      title="Nghe phát âm"
                    >
                      <Volume2 className="w-6 h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakChinese(currentVocab.hanzi, 0.55)}
                      className="px-2 py-1 rounded-xl bg-[#FAF6F0] text-[11px] font-bold text-[#5C534A]"
                    >
                      Chậm
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFB800]/18 text-[#92400E] text-xs font-extrabold">
                    Hán-Việt: {currentVocab.hanViet}
                  </span>
                  {currentVocab.radicals.map((r, idx) => (
                    <span
                      key={idx}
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
                    <strong>Mẹo nhớ nhanh:</strong> {currentVocab.memoryTip}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FAF6F0] p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-[#8C8277] mb-1">
                      Ví dụ thực tế
                    </div>
                    <div className="font-hanzi text-base font-bold text-[#1E1B18]">
                      {currentVocab.exampleSentence.hanzi}
                    </div>
                    {showPinyin && (
                      <div className="text-xs font-semibold text-[#FF5A36]">
                        {currentVocab.exampleSentence.pinyin}
                      </div>
                    )}
                    <div className="text-xs text-[#5C534A] mt-0.5">
                      {currentVocab.exampleSentence.meaning}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakChinese(currentVocab.exampleSentence.hanzi, 0.85)}
                    className="p-2.5 rounded-xl bg-white border border-[#EFE9E0] text-[#FF5A36] hover:bg-[#FF5A36]/10 transition shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: WRITE HANZI */}
          {step === 2 && (
            <div className="space-y-5 text-center animate-pop">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Bước 3 • Tập viết Hán tự ({writeIdx + 1}/{lesson.writeTargetHanzi.length})
                </span>
                <h2 className="text-xl font-extrabold text-[#1E1B18] mt-1">
                  Viết thử chữ{' '}
                  <span className="font-hanzi text-3xl text-[#FF5A36] mx-1">
                    {currentWriteChar}
                  </span>
                </h2>
                <p className="text-xs text-[#6E655C] mt-1">
                  Xem nét mẫu rồi viết theo đúng thứ tự nét trong ô Mễ tự cách
                </p>
              </div>

              <div className="flex justify-center">
                <HanziCanvas character={currentWriteChar} size={250} />
              </div>

              <button
                type="button"
                onClick={() => speakChinese(currentWriteChar, 0.8)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#EFE9E0] text-xs font-bold text-[#1E1B18] hover:bg-[#FAF6F0] transition"
              >
                <Volume2 className="w-4 h-4 text-[#FF5A36]" />
                Nghe âm đọc chữ "{currentWriteChar}"
              </button>
            </div>
          )}

          {/* STEP 3: INTERACTIVE QUIZ + TONE DRILL */}
          {step === 3 && currentQuiz && (
            <div className="space-y-5 animate-pop">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Bước 4 • Thực hành &amp; Phân biệt thanh điệu ({quizIdx + 1}/{allQuizzes.length})
                </span>
              </div>

              <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-5 sm:p-6 shadow-xs space-y-5">
                <h3 className="text-lg font-extrabold text-[#1E1B18]">{currentQuiz.prompt}</h3>

                {currentQuiz.type === 'listen_choose' && currentQuiz.audioText && (
                  <div className="flex justify-center gap-2 py-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(currentQuiz.audioText!, 0.82)}
                      className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#FF5A36]/12 hover:bg-[#FF5A36]/20 text-[#FF5A36] font-extrabold text-sm transition"
                    >
                      <Volume2 className="w-5 h-5" />
                      Nghe âm thanh
                    </button>
                    <button
                      type="button"
                      onClick={() => speakChinese(currentQuiz.audioText!, 0.55)}
                      className="px-3.5 py-3.5 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-[#5C534A] font-bold text-xs transition"
                    >
                      0.55x
                    </button>
                  </div>
                )}

                {currentQuiz.type !== 'sentence_build' && currentQuiz.options && (
                  <div className="grid grid-cols-1 gap-2.5">
                    {currentQuiz.options.map((opt) => {
                      const isSelected = selectedOption === opt;
                      const isRight = quizChecked && opt === currentQuiz.correctAnswer;
                      const isWrong = quizChecked && isSelected && !isRight;

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizChecked}
                          onClick={() => setSelectedOption(opt)}
                          className={`p-4 rounded-2xl border-2 text-left font-bold text-sm transition flex items-center justify-between ${
                            isRight
                              ? 'border-[#0F9D7A] bg-[#0F9D7A]/10 text-[#0F9D7A]'
                              : isWrong
                              ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#DC2626]'
                              : isSelected
                              ? 'border-[#FF5A36] bg-[#FF5A36]/8 text-[#1E1B18]'
                              : 'border-[#EFE9E0] bg-white hover:border-[#D4C8B8] text-[#1E1B18]'
                          }`}
                        >
                          <span>{opt}</span>
                          {isRight && <CheckCircle2 className="w-5 h-5 text-[#0F9D7A]" />}
                          {isWrong && <XCircle className="w-5 h-5 text-[#DC2626]" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuiz.type === 'sentence_build' && currentQuiz.tiles && (
                  <div className="space-y-4">
                    <div className="min-h-16 rounded-2xl bg-[#FAF6F0] border-2 border-dashed border-[#D9CFC2] p-3 flex flex-wrap gap-2 items-center">
                      {builtTiles.length === 0 ? (
                        <span className="text-xs text-[#8C8277]">
                          Chạm vào các thẻ từ bên dưới để ghép câu...
                        </span>
                      ) : (
                        builtTiles.map((tile, i) => (
                          <button
                            key={`${tile}-${i}`}
                            type="button"
                            disabled={quizChecked}
                            onClick={() =>
                              setBuiltTiles((prev) => prev.filter((_, idx) => idx !== i))
                            }
                            className="font-hanzi px-4 py-2 rounded-xl bg-white border-2 border-[#FF5A36] text-[#1E1B18] font-bold text-base shadow-xs"
                          >
                            {tile}
                          </button>
                        ))
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {currentQuiz.tiles.map((tile) => {
                        const used = builtTiles.includes(tile);
                        return (
                          <button
                            key={tile}
                            type="button"
                            disabled={used || quizChecked}
                            onClick={() => {
                              setBuiltTiles((prev) => [...prev, tile]);
                              speakChinese(tile, 0.9);
                            }}
                            className={`font-hanzi px-4 py-2.5 rounded-xl border-2 font-bold text-base transition ${
                              used
                                ? 'bg-[#F5EFE6] border-transparent text-transparent select-none'
                                : 'bg-white border-[#EFE9E0] hover:border-[#FF5A36] text-[#1E1B18] shadow-xs'
                            }`}
                          >
                            {tile}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {quizChecked && (
                  <div
                    className={`rounded-2xl p-4 text-sm ${
                      isCorrect
                        ? 'bg-[#0F9D7A]/10 text-[#065F46] border border-[#0F9D7A]/25'
                        : 'bg-[#EF4444]/10 text-[#991B1B] border border-[#EF4444]/25'
                    }`}
                  >
                    <div className="font-extrabold mb-1">
                      {isCorrect
                        ? 'Chính xác! Tuyệt vời 🎉'
                        : `Đáp án đúng: ${currentQuiz.correctAnswer}`}
                    </div>
                    <p className="text-xs opacity-90">{currentQuiz.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: SPEAKING / SHADOWING PRACTICE */}
          {step === 4 && speakingTarget && (
            <div className="space-y-5 text-center animate-pop">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A36]">
                  Bước 5 • Luyện nói phản xạ
                </span>
                <h2 className="text-xl font-extrabold text-[#1E1B18] mt-1">
                  Đọc to câu giao tiếp chính
                </h2>
                <p className="text-xs text-[#6E655C] mt-1">
                  Nghe mẫu rồi nhấn Micro để tự tin nói thành tiếng nhé
                </p>
              </div>

              <div className="rounded-3xl bg-white border-2 border-[#EFE9E0] p-6 space-y-4 shadow-xs">
                <div className="font-hanzi text-3xl sm:text-4xl font-black text-[#1E1B18]">
                  {speakingTarget.hanzi}
                </div>
                {showPinyin && (
                  <div className="text-base font-bold text-[#FF5A36]">{speakingTarget.pinyin}</div>
                )}
                <div className="text-sm font-semibold text-[#5C534A]">{speakingTarget.meaning}</div>

                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakChinese(speakingTarget.hanzi, 0.85)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-xs font-bold text-[#1E1B18] transition"
                  >
                    <Volume2 className="w-4 h-4 text-[#FF5A36]" />
                    Nghe mẫu
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(speakingTarget.hanzi, 0.58)}
                    className="px-3 py-2 rounded-xl bg-[#FAF6F0] hover:bg-[#EFE7DA] text-xs font-bold text-[#5C534A] transition"
                  >
                    Nghe chậm
                  </button>
                </div>
              </div>

              {isSpeechRecognitionSupported() ? (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleStartSpeaking}
                    disabled={isListening}
                    className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white shadow-xl transition ${
                      isListening
                        ? 'bg-[#EF4444] animate-pulse scale-105'
                        : 'bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] hover:scale-105'
                    }`}
                    aria-label="Nhấn để nói"
                  >
                    <Mic className="w-8 h-8" />
                  </button>
                  <div className="text-xs font-bold text-[#6E655C]">
                    {isListening ? 'Đang nghe bạn nói tiếng Trung...' : 'Chạm Micro để nói'}
                  </div>

                  {spokenText && (
                    <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4 max-w-sm mx-auto space-y-1.5 animate-pop">
                      <div className="text-[11px] font-bold uppercase text-[#8C8277]">
                        Hệ thống nghe được
                      </div>
                      <div className="font-hanzi text-lg font-bold text-[#1E1B18]">
                        {spokenText}
                      </div>
                      {speechScore !== null && (
                        <div
                          className={`text-xs font-extrabold ${
                            speechScore >= 65 ? 'text-[#0F9D7A]' : 'text-[#D97706]'
                          }`}
                        >
                          Độ khớp: {speechScore}%{' '}
                          {speechScore >= 65
                            ? '— Phát âm rất tốt! 🎉'
                            : '— Thử nói rõ thanh điệu hơn chút nữa nhé!'}
                        </div>
                      )}
                    </div>
                  )}

                  {speechError && (
                    <p className="text-xs font-semibold text-[#DC2626]">{speechError}</p>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl bg-[#FAF6F0] p-4 text-xs text-[#5C534A]">
                  Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Bạn hãy tự đọc to theo âm
                  mẫu 2–3 lần rồi bấm Hoàn thành nhé!
                </div>
              )}
            </div>
          )}

          {/* STEP 5: CELEBRATION */}
          {step === 5 && (
            <div className="text-center py-8 space-y-5 animate-pop">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-[#FFB800] to-[#FF5A36] flex items-center justify-center text-white shadow-xl animate-float">
                <Award className="w-10 h-10" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F9D7A]/12 text-[#0F9D7A] text-xs font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" /> Hoàn thành xuất sắc!
                </span>
                <h2 className="text-2xl font-black text-[#1E1B18] mt-2">
                  Bạn đã xong Bài {lesson.order}!
                </h2>
                <p className="text-sm text-[#5C534A] mt-1">{lesson.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4">
                  <div className="text-2xl font-black text-[#D97706]">+{lesson.xpReward}</div>
                  <div className="text-xs font-bold text-[#6E655C]">Điểm XP</div>
                </div>
                <div className="rounded-2xl bg-white border border-[#EFE9E0] p-4">
                  <div className="text-2xl font-black text-[#0F9D7A]">+{vocabList.length}</div>
                  <div className="text-xs font-bold text-[#6E655C]">Từ vào kho SRS</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="px-4 py-3.5 border-t border-[#EFE9E0] bg-white">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          {step === 0 && (
            <>
              <div />
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#FF5A36] hover:bg-[#E64926] text-white font-bold text-sm tactile-btn-primary flex items-center justify-center gap-2"
              >
                Học từ vựng ({vocabList.length} từ)
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 1 && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (vocabIdx > 0) setVocabIdx((i) => i - 1);
                  else setStep(0);
                }}
                className="px-4 py-3 rounded-2xl bg-[#FAF6F0] text-[#5C534A] font-bold text-sm flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Trước
              </button>
              <button
                type="button"
                onClick={() => {
                  if (vocabIdx + 1 < vocabList.length) setVocabIdx((i) => i + 1);
                  else setStep(2);
                }}
                className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl bg-[#FF5A36] hover:bg-[#E64926] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                {vocabIdx + 1 < vocabList.length ? 'Từ tiếp theo' : 'Sang Tập viết'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (writeIdx > 0) setWriteIdx((i) => i - 1);
                  else setStep(1);
                }}
                className="px-4 py-3 rounded-2xl bg-[#FAF6F0] text-[#5C534A] font-bold text-sm flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Trước
              </button>
              <button
                type="button"
                onClick={() => {
                  if (writeIdx + 1 < lesson.writeTargetHanzi.length) setWriteIdx((i) => i + 1);
                  else setStep(3);
                }}
                className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl bg-[#FF5A36] hover:bg-[#E64926] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                {writeIdx + 1 < lesson.writeTargetHanzi.length ? 'Chữ tiếp theo' : 'Làm bài tập'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <div />
              {!quizChecked ? (
                <button
                  type="button"
                  disabled={
                    currentQuiz?.type === 'sentence_build'
                      ? builtTiles.length === 0
                      : !selectedOption
                  }
                  onClick={handleCheckQuiz}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F9D7A] disabled:bg-[#D6CFC5] text-white font-bold text-sm tactile-btn-teal disabled:border-b-0"
                >
                  Kiểm tra đáp án
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#FF5A36] hover:bg-[#E64926] text-white font-bold text-sm tactile-btn-primary flex items-center justify-center gap-2"
                >
                  {quizIdx + 1 < allQuizzes.length ? 'Câu tiếp theo' : 'Sang Luyện nói'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </>
          )}

          {step === 4 && (
            <>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-3 rounded-2xl bg-[#FAF6F0] text-[#5C534A] font-bold text-sm flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Trước
              </button>
              <button
                type="button"
                onClick={handleFinishLesson}
                className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0F9D7A] to-[#0D8A6B] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
              >
                {speechScore !== null ? 'Hoàn thành bài học' : 'Bỏ qua & Hoàn thành'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 5 && (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B4A] to-[#E63E21] text-white font-bold text-sm shadow-lg shadow-[#FF5A36]/20"
            >
              Quay lại Lộ trình
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
