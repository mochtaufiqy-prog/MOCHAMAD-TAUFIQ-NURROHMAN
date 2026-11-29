import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Beaker,
  CheckCircle2,
  Circle,
  FlaskConical,
  RotateCcw,
} from 'lucide-react';
import pigmentMixingStrokesImg from '../assets/images/pigment_mixing_strokes_1795852661342.jpg';

type PrimaryId = 'merah' | 'kuning' | 'biru';
type SecondaryId = 'jingga' | 'hijau' | 'ungu';

interface PrimaryPigment {
  id: PrimaryId;
  name: string;
  hex: string;
  rgb: [number, number, number];
  cheapSource: string;
}

const PRIMARY_PIGMENTS: Record<PrimaryId, PrimaryPigment> = {
  merah: {
    id: 'merah',
    name: 'Merah',
    hex: '#E11D48',
    rgb: [225, 29, 72],
    cheapSource: 'Ekstrak Buah Naga / Cat Merah Ekonomis',
  },
  kuning: {
    id: 'kuning',
    name: 'Kuning',
    hex: '#EAB308',
    rgb: [234, 179, 8],
    cheapSource: 'Ekstrak Kunyit / Cat Kuning Ekonomis',
  },
  biru: {
    id: 'biru',
    name: 'Biru',
    hex: '#2563EB',
    rgb: [37, 99, 235],
    cheapSource: 'Seduhan Bunga Telang / Cat Biru Ekonomis',
  },
};

const SECONDARY_TARGETS: Record<
  SecondaryId,
  {
    id: SecondaryId;
    name: string;
    pair: [PrimaryId, PrimaryId];
    pureHex: string;
    pureRgb: [number, number, number];
    clue: string;
  }
> = {
  jingga: {
    id: 'jingga',
    name: 'Jingga',
    pair: ['merah', 'kuning'],
    pureHex: '#F97316',
    pureRgb: [249, 115, 22],
    clue: 'Gabungkan Merah dan Kuning dengan jumlah tetes yang sama (rasio 1 : 1).',
  },
  hijau: {
    id: 'hijau',
    name: 'Hijau',
    pair: ['kuning', 'biru'],
    pureHex: '#16A34A',
    pureRgb: [22, 163, 74],
    clue: 'Gabungkan Kuning dan Biru dengan jumlah tetes yang sama (rasio 1 : 1).',
  },
  ungu: {
    id: 'ungu',
    name: 'Ungu',
    pair: ['merah', 'biru'],
    pureHex: '#9333EA',
    pureRgb: [147, 51, 234],
    clue: 'Gabungkan Merah dan Biru dengan jumlah tetes yang sama (rasio 1 : 1).',
  },
};

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

interface Part1MisteriProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

export const Part1Misteri: React.FC<Part1MisteriProps> = ({
  isCompleted,
  onComplete,
  onBackHome,
  onNextPart,
}) => {
  const [pigmentA, setPigmentA] = useState<PrimaryId>('merah');
  const [pigmentB, setPigmentB] = useState<PrimaryId>('kuning');
  const [dropsA, setDropsA] = useState<number>(5);
  const [dropsB, setDropsB] = useState<number>(3);
  const [solvedMissions, setSolvedMissions] = useState<Record<SecondaryId, boolean>>(() => ({
    jingga: isCompleted,
    hijau: isCompleted,
    ungu: isCompleted,
  }));
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'info' | 'warning';
    title: string;
    message: string;
  } | null>(null);
  const [strokeImgFailed, setStrokeImgFailed] = useState(false);

  const mixAnalysis = useMemo(() => {
    const pA = PRIMARY_PIGMENTS[pigmentA];
    const pB = PRIMARY_PIGMENTS[pigmentB];
    const total = dropsA + dropsB;
    const divisor = gcd(dropsA, dropsB);
    const ratioStr = `${dropsA / divisor} : ${dropsB / divisor}`;

    if (pigmentA === pigmentB) {
      return {
        colorCss: pA.hex,
        resultName: `${pA.name} (Warna Primer)`,
        isPureSecondary: false,
        matchedSecondary: null as SecondaryId | null,
        ratioStr: `${dropsA} + ${dropsB} (sama)`,
        scienceSummary:
          'Mencampur dua bahan berwarna sama hanya menambah volume warna primer, tidak menghasilkan warna sekunder baru.',
      };
    }

    const pair = [pigmentA, pigmentB].sort().join('-');
    let targetId: SecondaryId = 'jingga';
    if (pair === 'kuning-merah') targetId = 'jingga';
    else if (pair === 'biru-kuning') targetId = 'hijau';
    else if (pair === 'biru-merah') targetId = 'ungu';

    const target = SECONDARY_TARGETS[targetId];
    const isBalanced = dropsA === dropsB;

    if (isBalanced) {
      return {
        colorCss: target.pureHex,
        resultName: `${target.name} (Warna Sekunder Murni)`,
        isPureSecondary: true,
        matchedSecondary: targetId,
        ratioStr: '1 : 1',
        scienceSummary: `Takaran ${dropsA} tetes ${pA.name} dan ${dropsB} tetes ${pB.name} memiliki rasio seimbang 1 : 1 sehingga menghasilkan warna sekunder ${target.name} yang murni.`,
      };
    }

    // Weighted interpolation between pure secondary and the dominant primary color
    const ratioA = dropsA / total;
    const dominant = dropsA > dropsB ? pA : pB;
    const dominanceFactor = Math.abs(ratioA - 0.5) * 2; // 0 to ~0.82
    const colorCss = lerpRgb(target.pureRgb, dominant.rgb, dominanceFactor * 0.72);

    return {
      colorCss,
      resultName: `${target.name} Ke-${dominant.name.toLowerCase()}an (Belum Seimbang)`,
      isPureSecondary: false,
      matchedSecondary: null as SecondaryId | null,
      ratioStr,
      scienceSummary: `Karena ${dominant.name} lebih banyak (${ratioStr}), pantulan cahaya condong ke ${dominant.name}. Seimbangkan jumlah tetes A dan B menjadi 1 : 1 untuk memperoleh ${target.name} murni.`,
    };
  }, [pigmentA, pigmentB, dropsA, dropsB]);

  const handleTestMix = () => {
    if (pigmentA === pigmentB) {
      setFeedback({
        type: 'warning',
        title: 'Kedua Bahan Masih Sama',
        message:
          'Pilih dua bahan warna primer yang berbeda (misalnya Merah dan Kuning) untuk menyelidiki terbentuknya warna sekunder.',
      });
      return;
    }

    if (!mixAnalysis.isPureSecondary || !mixAnalysis.matchedSecondary) {
      setFeedback({
        type: 'info',
        title: 'Rasio Campuran Belum 1 : 1',
        message: `Saat ini perbandinganmu adalah ${mixAnalysis.ratioStr}. Atur jumlah tetes Bahan A dan Bahan B agar sama banyak (misal 5 : 5) supaya warna sekunder murni muncul.`,
      });
      return;
    }

    const foundId = mixAnalysis.matchedSecondary;
    const updated = { ...solvedMissions, [foundId]: true };
    setSolvedMissions(updated);

    const solvedCount = Object.values(updated).filter(Boolean).length;
    if (solvedCount === 3) {
      onComplete();
      setFeedback({
        type: 'success',
        title: `Misteri ${SECONDARY_TARGETS[foundId].name} Terpecahkan · Semua 3 Misi Selesai`,
        message:
          'Selamat! Kamu berhasil membuktikan bahwa 3 warna dasar murah sudah cukup untuk menciptakan Jingga, Hijau, dan Ungu dengan rasio 1 : 1.',
      });
    } else {
      setFeedback({
        type: 'success',
        title: `Misteri ${SECONDARY_TARGETS[foundId].name} Terpecahkan`,
        message: `Benar! ${PRIMARY_PIGMENTS[pigmentA].name} + ${PRIMARY_PIGMENTS[pigmentB].name} dengan rasio 1 : 1 menghasilkan ${SECONDARY_TARGETS[foundId].name}. Lanjutkan ke warna sekunder berikutnya.`,
      });
    }
  };

  const handleResetLab = () => {
    setPigmentA('merah');
    setPigmentB('kuning');
    setDropsA(5);
    setDropsB(3);
    setFeedback(null);
  };

  const solvedCount = Object.values(solvedMissions).filter(Boolean).length;
  const allSolved = solvedCount === 3;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Module Subheader with Kembali ke Beranda */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-700">Bagian 01</span>
            <span aria-hidden="true">·</span>
            <span>Eksplorasi Lab Pencampuran</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Selesai</span>
                </span>
              </>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Misteri Warna Sekunder
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Kasus: Di ruang seni rupa hanya tersedia 3 warna dasar murah (Merah, Kuning, Biru).
            Temukan takaran yang tepat untuk memunculkan Jingga, Hijau, dan Ungu!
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

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone (Interactive Stage - 7 cols) */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="w-5 h-5 text-blue-700" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Laboratorium Pencampuran Pigmen
              </h2>
            </div>
            <button
              type="button"
              onClick={handleResetLab}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Atur Ulang</span>
            </button>
          </div>

          {/* Visual Beaker & Mixing Output Stage */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5 flex flex-col items-center justify-center space-y-3">
              {/* SVG Mixing Beaker */}
              <svg
                viewBox="0 0 180 180"
                className="w-40 h-40"
                role="img"
                aria-label={`Wadah pencampuran menghasilkan warna ${mixAnalysis.resultName}`}
              >
                {/* Drop indicators above beaker */}
                <circle cx="68" cy="24" r="10" fill={PRIMARY_PIGMENTS[pigmentA].hex} />
                <text
                  x="68"
                  y="27"
                  textAnchor="middle"
                  className="font-mono text-[9px] font-bold"
                  fill={pigmentA === 'kuning' ? '#0F172A' : '#FFFFFF'}
                >
                  {dropsA}
                </text>
                <circle cx="112" cy="24" r="10" fill={PRIMARY_PIGMENTS[pigmentB].hex} />
                <text
                  x="112"
                  y="27"
                  textAnchor="middle"
                  className="font-mono text-[9px] font-bold"
                  fill={pigmentB === 'kuning' ? '#0F172A' : '#FFFFFF'}
                >
                  {dropsB}
                </text>

                {/* Liquid mix inside beaker */}
                <path
                  d="M 46 86 L 134 86 L 142 146 Q 143 156 132 156 L 48 156 Q 37 156 38 146 Z"
                  fill={mixAnalysis.colorCss}
                  className="transition-colors duration-200"
                />
                {/* Beaker outline */}
                <path
                  d="M 48 50 L 36 146 Q 35 158 48 158 L 132 158 Q 145 158 144 146 L 132 50"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="42" y1="50" x2="138" y2="50" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                {/* Measurement tick marks */}
                <line x1="52" y1="100" x2="64" y2="100" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="50" y1="120" x2="62" y2="120" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
                <line x1="48" y1="140" x2="60" y2="140" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" />
              </svg>

              <div className="text-center">
                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  Rasio Tetes: {mixAnalysis.ratioStr}
                </p>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-lg border border-slate-300 shrink-0"
                  style={{ backgroundColor: mixAnalysis.colorCss }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500">Hasil Campuran Saat Ini</p>
                  <p className="font-display text-lg font-bold text-slate-900">
                    {mixAnalysis.resultName}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {mixAnalysis.scienceSummary}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleTestMix}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <Beaker className="w-4 h-4 shrink-0" />
                  <span>Uji & Simpan Hasil Campuran</span>
                </button>
              </div>
            </div>
          </div>

          {/* Feedback callout after clicking Test Mix */}
          {feedback && (
            <div
              role="status"
              className={`rounded-xl p-4 border text-sm space-y-1 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : feedback.type === 'warning'
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-blue-50 border-blue-200 text-blue-950'
              }`}
            >
              <p className="font-semibold">{feedback.title}</p>
              <p className="opacity-90">{feedback.message}</p>
            </div>
          )}

          {/* Controls: Pigment Selectors & Volume Drop Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {/* Slot A */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">Bahan Warna A</p>
                <p className="text-xs text-slate-600">
                  {PRIMARY_PIGMENTS[pigmentA].cheapSource}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(PRIMARY_PIGMENTS) as PrimaryId[]).map((id) => {
                  const item = PRIMARY_PIGMENTS[id];
                  const active = pigmentA === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPigmentA(id)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 min-h-[40px] ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: item.hex }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="slider-drops-a" className="font-medium text-slate-700">
                    Takaran Bahan A
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {dropsA} tetes
                  </span>
                </div>
                <input
                  id="slider-drops-a"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={dropsA}
                  onChange={(e) => setDropsA(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                  <span>1 tetes</span>
                  <span>5 tetes</span>
                  <span>10 tetes</span>
                </div>
              </div>
            </div>

            {/* Slot B */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">Bahan Warna B</p>
                <p className="text-xs text-slate-600">
                  {PRIMARY_PIGMENTS[pigmentB].cheapSource}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(PRIMARY_PIGMENTS) as PrimaryId[]).map((id) => {
                  const item = PRIMARY_PIGMENTS[id];
                  const active = pigmentB === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPigmentB(id)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 min-h-[40px] ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: item.hex }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="slider-drops-b" className="font-medium text-slate-700">
                    Takaran Bahan B
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {dropsB} tetes
                  </span>
                </div>
                <input
                  id="slider-drops-b"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={dropsB}
                  onChange={(e) => setDropsB(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
                  <span>1 tetes</span>
                  <span>5 tetes</span>
                  <span>10 tetes</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Zone (Missions & Visual Reference - 5 cols) */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Daftar Misi Penemuan Warna
              </h2>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                {solvedCount}/3 Terpecahkan
              </span>
            </div>

            <div className="space-y-3">
              {(Object.keys(SECONDARY_TARGETS) as SecondaryId[]).map((id, idx) => {
                const mission = SECONDARY_TARGETS[id];
                const solved = solvedMissions[id];
                return (
                  <div
                    key={id}
                    className={`rounded-xl p-4 border transition-colors ${
                      solved
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-6 h-6 rounded-md border border-slate-300 shrink-0"
                          style={{ backgroundColor: mission.pureHex }}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-display font-bold text-sm text-slate-900">
                            Misi 0{idx + 1}: Temukan Warna {mission.name}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{mission.clue}</p>
                        </div>
                      </div>
                      {solved ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Berhasil</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 shrink-0">
                          <Circle className="w-3.5 h-3.5" />
                          <span>Belum</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Macro Visual Reference Card */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="aspect-video bg-slate-100">
              {!strokeImgFailed ? (
                <img
                  src={pigmentMixingStrokesImg}
                  alt="Sapuan kuas pigmen merah, kuning, dan biru yang bercampur menjadi jingga, hijau, dan ungu di atas kertas gambar"
                  referrerPolicy="no-referrer"
                  onError={() => setStrokeImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-slate-500">
                  Ilustrasi sapuan pigmen warna primer membentuk warna sekunder
                </div>
              )}
            </div>
            <div className="p-4 space-y-1">
              <p className="font-display text-sm font-bold text-slate-900">
                Bukti Nyata Sapuan Kuas Pigmen
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pada kertas gambar bertekstur, pertemuan pigmen Merah, Kuning, dan Biru menghasilkan
                transisi warna sekunder Jingga, Hijau, dan Ungu secara langsung.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Action Navigation Bar */}
      <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors min-h-[42px]"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-3">
          {!isCompleted && (
            <button
              type="button"
              onClick={onComplete}
              disabled={!allSolved}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[42px] ${
                allSolved
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Tandai Bagian 1 Selesai</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (allSolved && !isCompleted) onComplete();
              onNextPart();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px]"
          >
            <span>Lanjut ke Bagian 02: Kenali Warna Sekunder</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </footer>
    </main>
  );
};
