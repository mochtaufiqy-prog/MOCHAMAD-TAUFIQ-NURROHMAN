import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/colorData';

interface Part4KuisProps {
  isCompleted: boolean;
  savedScore: number | null;
  onComplete: (score: number) => void;
  onBackHome: () => void;
}

export const Part4Kuis: React.FC<Part4KuisProps> = ({
  isCompleted,
  savedScore,
  onComplete,
  onBackHome,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCurrentCorrect = chosenOption === currentQuestion.correctIndex;

  const totalCorrect = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      const finalScore = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);
      setShowSummary(true);
      onComplete(finalScore);
    }
  };

  const handleRestartQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const finalScore = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);
  const masteryLabel =
    finalScore >= 85
      ? 'Sangat Menguasai Materi'
      : finalScore >= 65
      ? 'Cukup Baik, Pertahankan'
      : 'Perlu Meninjau Materi Bagian 1–2';

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Subheader with Kembali ke Beranda */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-700">Bagian 04</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi Pemahaman STEM</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Selesai{savedScore !== null ? ` · Skor ${savedScore}` : ''}</span>
                </span>
              </>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Kuis Warna Sekunder
          </h1>
          <p className="text-sm text-slate-600">
            Jawab 8 pertanyaan berikut untuk menguji pemahamanmu tentang macam-macam warna, warna
            sekunder, rasio pencampuran, geometri lingkaran warna, dan bahan lukis murah.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto min-h-[42px]"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {!showSummary ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress indicator */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-medium">{currentQuestion.topic}</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-200"
                style={{
                  width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Question Prompt & Optional Visual Swatch Pair */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
              {currentQuestion.question}
            </h2>

            {currentQuestion.swatchPair && (
              <div className="inline-flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span
                  className="w-8 h-8 rounded-lg border border-slate-300"
                  style={{ backgroundColor: currentQuestion.swatchPair[0] }}
                  aria-hidden="true"
                />
                <span className="font-mono text-sm font-bold text-slate-500">+</span>
                <span
                  className="w-8 h-8 rounded-lg border border-slate-300"
                  style={{ backgroundColor: currentQuestion.swatchPair[1] }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-slate-600 ml-1 tabular-nums">
                  Rasio 1 : 1
                </span>
              </div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((optText, idx) => {
              const isSelected = chosenOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;
              const letter = ['A', 'B', 'C', 'D'][idx];

              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300';

              if (hasAnsweredCurrent) {
                if (isRightOption) {
                  styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                } else if (isSelected && !isRightOption) {
                  styleClass = 'border-rose-400 bg-rose-50 text-rose-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50/50 text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 min-h-[52px] ${styleClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 mt-0.5 shrink-0">
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base">{optText}</span>
                  </div>

                  {hasAnsweredCurrent && isRightOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Benar</span>
                    </span>
                  )}
                  {hasAnsweredCurrent && isSelected && !isRightOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>Kurang Tepat</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation & Next Button */}
          {hasAnsweredCurrent && (
            <div className="pt-2 space-y-4">
              <div
                role="status"
                className={`rounded-xl p-4 border text-sm space-y-1 ${
                  isCurrentCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <p className="font-semibold">
                  {isCurrentCorrect ? 'Jawaban Benar' : 'Pembahasan Jawaban'}
                </p>
                <p className="leading-relaxed opacity-95">{currentQuestion.explanation}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px]"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Akhir Kuis'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Summary Evaluation Card */
        <section className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 mx-auto">
            <Award className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-emerald-700">
              Evaluasi Bagian 04 Selesai
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
              Skor Akhir: {finalScore} / 100
            </h2>
            <p className="text-sm text-slate-600 tabular-nums">
              Kamu menjawab benar <span className="font-semibold text-slate-900">{totalCorrect}</span>{' '}
              dari <span className="font-semibold text-slate-900">{QUIZ_QUESTIONS.length}</span>{' '}
              soal ({masteryLabel}).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors min-h-[42px]"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </section>
      )}

      {/* Bottom Action Bar */}
      <footer className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors min-h-[42px]"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Kembali ke Beranda</span>
        </button>

        <span className="text-xs text-slate-500 tabular-nums">
          Bagian 04 · Kuis Warna Sekunder
        </span>
      </footer>
    </main>
  );
};
