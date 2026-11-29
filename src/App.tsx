import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { Part1Misteri } from './components/Part1Misteri';
import { Part2Kenali } from './components/Part2Kenali';
import { Part3Rancang } from './components/Part3Rancang';
import { Part4Kuis } from './components/Part4Kuis';
import { TopBar } from './components/TopBar';
import { LearningPartId, ModuleId } from './types';

const STORAGE_KEY = 'warna_mpi_stem_progress_v1';

interface StoredProgress {
  completedParts: Record<LearningPartId, boolean>;
  quizScore: number | null;
}

const DEFAULT_PROGRESS: StoredProgress = {
  completedParts: {
    misteri: false,
    kenali: false,
    rancang: false,
    kuis: false,
  },
  quizScore: null,
};

function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      completedParts: {
        ...DEFAULT_PROGRESS.completedParts,
        ...(parsed.completedParts || {}),
      },
      quizScore: typeof parsed.quizScore === 'number' ? parsed.quizScore : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('beranda');
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleNavigate = (target: ModuleId) => {
    setActiveModule(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markPartComplete = (partId: LearningPartId, score?: number) => {
    setProgress((prev) => ({
      completedParts: {
        ...prev.completedParts,
        [partId]: true,
      },
      quizScore: typeof score === 'number' ? score : prev.quizScore,
    }));
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeModule={activeModule}
        completedParts={progress.completedParts}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {activeModule === 'beranda' && (
          <HomePage
            completedParts={progress.completedParts}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
            quizScore={progress.quizScore}
          />
        )}

        {activeModule === 'misteri' && (
          <Part1Misteri
            isCompleted={progress.completedParts.misteri}
            onComplete={() => markPartComplete('misteri')}
            onBackHome={() => handleNavigate('beranda')}
            onNextPart={() => handleNavigate('kenali')}
          />
        )}

        {activeModule === 'kenali' && (
          <Part2Kenali
            isCompleted={progress.completedParts.kenali}
            onComplete={() => markPartComplete('kenali')}
            onBackHome={() => handleNavigate('beranda')}
            onNextPart={() => handleNavigate('rancang')}
          />
        )}

        {activeModule === 'rancang' && (
          <Part3Rancang
            isCompleted={progress.completedParts.rancang}
            onComplete={() => markPartComplete('rancang')}
            onBackHome={() => handleNavigate('beranda')}
            onNextPart={() => handleNavigate('kuis')}
          />
        )}

        {activeModule === 'kuis' && (
          <Part4Kuis
            isCompleted={progress.completedParts.kuis}
            savedScore={progress.quizScore}
            onComplete={(score) => markPartComplete('kuis', score)}
            onBackHome={() => handleNavigate('beranda')}
          />
        )}
      </div>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>WARNA · MPI STEM Seni Rupa Kelas VII (Warna Sekunder)</span>
          <span>Kurikulum Merdeka · Fase D</span>
        </div>
      </footer>
    </div>
  );
}
