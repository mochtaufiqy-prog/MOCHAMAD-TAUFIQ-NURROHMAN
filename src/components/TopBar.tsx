import React from 'react';
import { CheckCircle2, Home, ArrowRight } from 'lucide-react';
import { LearningPartId, ModuleId } from '../types';
import { LEARNING_PARTS } from '../data/colorData';

interface TopBarProps {
  activeModule: ModuleId;
  completedParts: Record<LearningPartId, boolean>;
  onNavigate: (module: ModuleId) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeModule,
  completedParts,
  onNavigate,
}) => {
  const nextIncomplete = LEARNING_PARTS.find((p) => !completedParts[p.id]);
  const primaryTarget: ModuleId =
    activeModule === 'beranda'
      ? nextIncomplete
        ? nextIncomplete.id
        : 'misteri'
      : 'beranda';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md px-1"
        >
          WARNA
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi Bagian Pembelajaran"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              activeModule === 'beranda'
                ? 'text-blue-700 border-blue-700 font-semibold'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            Beranda
          </button>

          {LEARNING_PARTS.map((part) => {
            const isActive = activeModule === part.id;
            const isDone = completedParts[part.id];
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onNavigate(part.id)}
                className={`py-1 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'text-blue-700 border-blue-700 font-semibold'
                    : 'text-slate-600 border-transparent hover:text-slate-900'
                }`}
              >
                <span>
                  {part.number}. {part.title.split(' ')[0]}
                </span>
                {isDone && (
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action Button */}
        <div className="flex items-center shrink-0">
          {activeModule === 'beranda' ? (
            <button
              type="button"
              onClick={() => onNavigate(primaryTarget)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>
                {nextIncomplete
                  ? `Buka Bagian ${nextIncomplete.number}`
                  : 'Ulangi Bagian 01'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-900 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
