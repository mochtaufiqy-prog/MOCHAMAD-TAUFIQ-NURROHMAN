import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  Wrench,
} from 'lucide-react';
import { BUDGET_KITS, COLOR_SECTORS } from '../data/colorData';
import { ColorSector } from '../types';
import { ColorWheelSvg, SectorId } from './ColorWheelSvg';

type StemTab = 'S' | 'T' | 'E' | 'M';

const STEM_CONTENT: Record<
  StemTab,
  {
    code: string;
    title: string;
    summary: string;
    points: string[];
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  S: {
    code: 'Science',
    title: 'Sains Pigmen & Cahaya Subtraktif',
    summary:
      'Warna pada cat dan pewarna alami bekerja secara subtraktif: setiap pigmen menyerap sebagian spektrum cahaya putih dan memantulkan sisanya ke mata kita.',
    points: [
      'Pigmen Merah menyerap hijau & biru, memantulkan merah.',
      'Pigmen Kuning menyerap biru, memantulkan merah & hijau (tampak kuning).',
      'Saat Kuning dan Biru digabung (1 : 1), biru menyerap merah dan kuning menyerap biru sehingga hanya spektrum Hijau yang dipantulkan kuat.',
    ],
    icon: FlaskConical,
  },
  T: {
    code: 'Technology',
    title: 'Teknologi Alat & Bahan Lukis Hemat',
    summary:
      'Membuat diagram warna tidak harus memakai set 12–24 warna pabrikan. Kita bisa memanfaatkan teknologi bahan sederhana di sekitar sekolah dan rumah.',
    points: [
      'Cukup gunakan 3 warna primer (cat air/poster ekonomis) atau ekstrak tanaman lokal (kunyit, buah naga, bunga telang).',
      'Gunakan palet daur ulang seperti tutup botol plastik atau wadah telur bersih untuk mencampur tiap warna.',
      'Gunakan pipet tetes, sedotan, atau sendok takar kecil agar jumlah tetesan terukur tepat.',
    ],
    icon: Cpu,
  },
  E: {
    code: 'Engineering',
    title: 'Rekayasa Tata Letak Diagram Warna',
    summary:
      'Perancangan diagram warna membutuhkan konstruksi yang rapi agar cat basah dari satu sektor tidak merembes mencemari sektor sebelahnya.',
    points: [
      'Gunakan kertas gambar tebal (min. 120–150 gsm) atau karton manila bekas kemasan agar tidak mudah robek saat terkena air.',
      'Beri jarak celah tipis atau garis batas pensil/krayon putih antarsektor sebagai tanggul penahan cairan.',
      'Warnai sektor yang tidak bersentuhan terlebih dahulu (misal 3 primer dulu), tunggu 3 menit hingga kering, lalu isi sektor sekunder.',
    ],
    icon: Wrench,
  },
  M: {
    code: 'Mathematics',
    title: 'Matematika Sudut Lingkaran & Rasio',
    summary:
      'Kesimetrisan diagram lingkaran warna dan kemurnian warna sekunder bergantung penuh pada ketepatan hitung matematika.',
    points: [
      'Satu lingkaran penuh = 360°. Untuk diagram 6 warna (3 primer + 3 sekunder), tiap sektor memiliki sudut tepat 360° ÷ 6 = 60°.',
      'Tiga warna primer berada di titik 0°, 120°, dan 240° (membentuk segitiga sama sisi).',
      'Rasio pencampuran warna sekunder murni wajib 1 : 1 (misal 4 tetes : 4 tetes). Rasio tidak seimbang seperti 3 : 1 menghasilkan warna tersier.',
    ],
    icon: Compass,
  },
};

interface Part2KenaliProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

export const Part2Kenali: React.FC<Part2KenaliProps> = ({
  isCompleted,
  onComplete,
  onBackHome,
  onNextPart,
}) => {
  const [selectedSector, setSelectedSector] = useState<ColorSector>(COLOR_SECTORS[1]); // default Jingga
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | 'Primer' | 'Sekunder'>('Semua');
  const [exploredSectors, setExploredSectors] = useState<Set<SectorId>>(
    () => new Set<SectorId>(['jingga'])
  );
  const [activeStem, setActiveStem] = useState<StemTab>('S');

  const handleSelectSector = (sector: ColorSector) => {
    setSelectedSector(sector);
    setExploredSectors((prev) => {
      const next = new Set(prev);
      next.add(sector.id);
      return next;
    });
  };

  const stemInfo = STEM_CONTENT[activeStem];
  const StemIcon = stemInfo.icon;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Subheader with Kembali ke Beranda */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-700">Bagian 02</span>
            <span aria-hidden="true">·</span>
            <span>Materi Interaktif & Analisis STEM</span>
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
            Kenali Warna Sekunder
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Klik setiap bagian pada diagram lingkaran warna di bawah untuk mempelajari hubungan
            warna primer, warna sekunder, sudut lingkaran, serta bahan lukis hemat biaya.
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

      {/* Main Split: Interactive Color Wheel + Inspector */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Color Wheel */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Diagram Lingkaran Warna (6 Bagian)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Dieksplorasi: {exploredSectors.size}/6 warna
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter kategori warna"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {(['Semua', 'Primer', 'Sekunder'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    categoryFilter === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="py-2">
            <ColorWheelSvg
              selectedId={selectedSector.id}
              onSelectSector={handleSelectSector}
              highlightedCategory={categoryFilter}
              size={350}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-slate-100">
            {COLOR_SECTORS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSector(s)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  selectedSector.id === s.id
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.hex }}
                  aria-hidden="true"
                />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Sector Inspector + STEM Pillar Tabs */}
        <div className="lg:col-span-6 space-y-6">
          {/* Inspector Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span
                  className="w-12 h-12 rounded-xl border border-slate-300 shrink-0"
                  style={{ backgroundColor: selectedSector.hex }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Warna {selectedSector.category} · Sudut {selectedSector.angle}°
                  </p>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    {selectedSector.name}
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md tabular-nums">
                Rasio {selectedSector.ratio}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">Formula Pembentukan</p>
                <p className="text-slate-900 font-medium">{selectedSector.formula}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500">Karakter Visual</p>
                <p className="text-slate-700">{selectedSector.visualCharacter}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-sm pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500">Penjelasan Sains (Pigmen)</p>
              <p className="text-slate-700 leading-relaxed">{selectedSector.scienceNote}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1 text-sm">
              <p className="text-xs font-semibold text-blue-700">Alternatif Bahan Lukis Murah</p>
              <p className="text-slate-800">{selectedSector.cheapMaterial}</p>
            </div>
          </div>

          {/* 4 Pilar STEM Interactive Tabs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Bedah Konsep Lewat 4 Pilar STEM
              </h3>
              <div
                role="tablist"
                aria-label="Pilar STEM"
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
              >
                {(['S', 'T', 'E', 'M'] as StemTab[]).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={activeStem === tab}
                    onClick={() => setActiveStem(tab)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors whitespace-nowrap ${
                      activeStem === tab
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab} · {STEM_CONTENT[tab].code}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-2.5 text-slate-900">
                <StemIcon className="w-5 h-5 text-blue-700 shrink-0" />
                <h4 className="font-display font-bold text-base">{stemInfo.title}</h4>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{stemInfo.summary}</p>
              <ul className="space-y-2 text-sm text-slate-700 pt-1">
                {stemInfo.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table of Affordable Materials */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Perbandingan Pilihan Bahan Lukis Murah vs Set Cat Lengkap
          </h2>
          <p className="text-sm text-slate-600">
            Dengan memahami warna sekunder, siswa tidak perlu membeli banyak botol warna jadi.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Pilihan Paket Bahan</th>
                <th className="py-3 px-4">Sumber 3 Warna Primer</th>
                <th className="py-3 px-4">Estimasi Biaya</th>
                <th className="py-3 px-4">Waktu Kering</th>
                <th className="py-3 pl-4">Keunggulan Utama</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {BUDGET_KITS.map((kit) => (
                <tr key={kit.id}>
                  <td className="py-3.5 pr-4 font-semibold text-slate-900 whitespace-nowrap">
                    {kit.name}
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    Merah, Kuning, Biru ({kit.subtitle.toLowerCase()})
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                    Rp {kit.totalCost.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                    {kit.dryingTime}
                  </td>
                  <td className="py-3.5 pl-4 text-xs leading-relaxed">{kit.pros}</td>
                </tr>
              ))}
              <tr className="bg-slate-50/70 text-slate-500">
                <td className="py-3.5 pr-4 font-medium whitespace-nowrap">
                  Pembanding: Set 6–12 Cat Komersial Jadi
                </td>
                <td className="py-3.5 px-4 text-xs">Seluruh warna dibeli terpisah tanpa mencampur</td>
                <td className="py-3.5 px-4 font-mono font-semibold text-slate-700 tabular-nums whitespace-nowrap">
                  Rp 24.000+
                </td>
                <td className="py-3.5 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                  4–6 menit
                </td>
                <td className="py-3.5 pl-4 text-xs">
                  Biaya jauh lebih mahal dan tidak melatih keterampilan pencampuran warna.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Navigation Bar */}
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
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors min-h-[42px]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Tandai Bagian 2 Selesai</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!isCompleted) onComplete();
              onNextPart();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px]"
          >
            <span>Lanjut ke Bagian 03: Rancang Warna Sekunder</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </footer>
    </main>
  );
};
