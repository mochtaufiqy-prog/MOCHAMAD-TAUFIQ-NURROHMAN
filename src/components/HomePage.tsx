import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Palette,
  RotateCcw,
} from 'lucide-react';
import { LEARNING_PARTS } from '../data/colorData';
import { LearningPartId, ModuleId } from '../types';
import heroColorMaterialsImg from '../assets/images/hero_color_materials_1795852660441.jpg';

interface HomePageProps {
  completedParts: Record<LearningPartId, boolean>;
  onNavigate: (module: ModuleId) => void;
  onResetProgress: () => void;
  quizScore: number | null;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedParts,
  onNavigate,
  onResetProgress,
  quizScore,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const completedCount = Object.values(completedParts).filter(Boolean).length;
  const allCompleted = completedCount === LEARNING_PARTS.length;
  const nextPart = LEARNING_PARTS.find((part) => !completedParts[part.id]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Hero Section: Two-column balanced split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>MPI STEM Seni Rupa</span>
              <span aria-hidden="true">·</span>
              <span>Kelas VII (Fase D)</span>
              <span aria-hidden="true">·</span>
              <span>Materi Warna Sekunder</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-balance leading-[1.08]">
              WARNA
            </h1>

            {/* Masalah Utama Beranda */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-2.5">
              <p className="text-xs font-semibold tracking-wide text-blue-700">
                Masalah Kontekstual · Macam-macam Warna dalam Seni Rupa
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 text-balance leading-snug">
                “Bisakah kita membuat diagram warna dari bahan lukis yang murah?”
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Banyak siswa mengira diagram lingkaran warna lengkap membutuhkan cat berharga mahal.
                Melalui pendekatan Sains, Teknologi, Rekayasa, dan Matematika (STEM), selidiki cara
                menciptakan warna sekunder secara akurat hanya dari tiga warna dasar sederhana.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(nextPart ? nextPart.id : 'misteri')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>
                  {nextPart
                    ? `Mulai Bagian ${nextPart.number}: ${nextPart.title}`
                    : 'Tinjau Ulang dari Bagian 01'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-slate-600 tabular-nums">
              <span className="font-semibold text-slate-900">
                Progres: {completedCount}/{LEARNING_PARTS.length} bagian
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors py-1.5 px-2 rounded-md hover:bg-slate-100 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Visual Right Column */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[260px] bg-slate-100">
            {!heroImgFailed ? (
              <img
                src={heroColorMaterialsImg}
                alt="Eksperimen bahan lukis murah dari pewarna alami kunyit, pandan, buah naga, cat siswa, dan diagram lingkaran warna enam bagian"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-600 space-y-3">
                <Palette className="w-10 h-10 text-blue-700" />
                <p className="font-display font-semibold text-slate-900">
                  Eksplorasi Pigmen & Diagram Warna
                </p>
                <p className="text-xs text-slate-500 max-w-xs">
                  Kunyit, daun pandan, buah naga, dan cat primer ekonomis untuk pembelajaran warna
                  sekunder Kelas VII.
                </p>
              </div>
            )}
          </div>
          <div className="p-4 sm:px-6 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
            <span>Eksperimen bahan lokal dan cat dasar hemat biaya</span>
            <span className="font-mono text-slate-500 shrink-0 tabular-nums">3 Primer → 6 Warna</span>
          </div>
        </div>
      </section>

      {/* Completion Banner when all 4 parts are finished */}
      {allCompleted && (
        <section
          aria-live="polite"
          className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-emerald-950">
                Seluruh 4 Bagian MPI STEM Selesai
              </h3>
              <p className="text-sm text-emerald-900">
                Kamu telah memecahkan misteri warna sekunder, memahami diagram lingkaran warna,
                merancang diagram dari bahan lukis murah, dan menyelesaikan kuis evaluasi
                {quizScore !== null ? ` dengan skor ${quizScore}/100.` : '.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rancang')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-950 bg-white border border-emerald-300 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Lihat Rancangan Diagram</span>
          </button>
        </section>
      )}

      {/* Sequential 4-Part Menu */}
      <section aria-labelledby="menu-bagian-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="menu-bagian-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            >
              Alur Belajar 4 Bagian Berurutan
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ikuti tahapan secara berurutan dari bagian 01 hingga 04. Bagian yang telah selesai
              ditandai dengan centang.
            </p>
          </div>
          <div className="text-xs font-medium text-slate-500 tabular-nums">
            {completedCount} dari 4 bagian selesai
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {LEARNING_PARTS.map((part, index) => {
            const isDone = completedParts[part.id];
            const prevPart = index > 0 ? LEARNING_PARTS[index - 1] : null;
            const isRecommendedNext =
              !isDone && (!prevPart || completedParts[prevPart.id]);

            return (
              <article
                key={part.id}
                className={`bg-white rounded-2xl p-6 border flex flex-col justify-between transition-colors ${
                  isDone
                    ? 'border-emerald-300'
                    : isRecommendedNext
                    ? 'border-blue-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="space-y-4">
                  {/* Top metadata line: Zero-pill discipline */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-500 tabular-nums">
                      Bagian {part.number}
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                        <Circle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Belum selesai</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                      {part.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {part.subtitle} · {part.stemFocus}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {part.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(part.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[42px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                        : isRecommendedNext
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    <span>
                      {isDone
                        ? 'Tinjau Bagian'
                        : isRecommendedNext
                        ? 'Mulai Sekarang'
                        : 'Buka Bagian'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
