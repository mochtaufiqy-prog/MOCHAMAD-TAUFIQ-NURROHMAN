import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Hammer,
  RotateCcw,
} from 'lucide-react';
import { BUDGET_KITS, COLOR_SECTORS } from '../data/colorData';
import { ColorSector } from '../types';
import { ColorWheelSvg, SectorId } from './ColorWheelSvg';

type SecondarySlotId = 'jingga' | 'hijau' | 'ungu';
type FormulaPairId = 'merah-kuning' | 'kuning-biru' | 'merah-biru';
type RatioOption = '1:1' | '2:1' | '3:1';

const SLOT_CONFIG: Record<
  SecondarySlotId,
  {
    id: SecondarySlotId;
    angle: number;
    betweenLabel: string;
    expectedPair: FormulaPairId;
    expectedName: string;
    hex: string;
  }
> = {
  jingga: {
    id: 'jingga',
    angle: 60,
    betweenLabel: 'Di antara Merah (0°) & Kuning (120°)',
    expectedPair: 'merah-kuning',
    expectedName: 'Jingga',
    hex: '#F97316',
  },
  hijau: {
    id: 'hijau',
    angle: 180,
    betweenLabel: 'Di antara Kuning (120°) & Biru (240°)',
    expectedPair: 'kuning-biru',
    expectedName: 'Hijau',
    hex: '#16A34A',
  },
  ungu: {
    id: 'ungu',
    angle: 300,
    betweenLabel: 'Di antara Biru (240°) & Merah (0°)',
    expectedPair: 'merah-biru',
    expectedName: 'Ungu',
    hex: '#9333EA',
  },
};

const FORMULA_OPTIONS: { id: FormulaPairId; label: string; resultName: string }[] = [
  { id: 'merah-kuning', label: 'Bahan Merah + Bahan Kuning', resultName: 'Jingga' },
  { id: 'kuning-biru', label: 'Bahan Kuning + Bahan Biru', resultName: 'Hijau' },
  { id: 'merah-biru', label: 'Bahan Merah + Bahan Biru', resultName: 'Ungu' },
];

interface Part3RancangProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextPart: () => void;
}

export const Part3Rancang: React.FC<Part3RancangProps> = ({
  isCompleted,
  onComplete,
  onBackHome,
  onNextPart,
}) => {
  const [selectedKitId, setSelectedKitId] = useState<string>(BUDGET_KITS[0].id);
  const [designerName, setDesignerName] = useState<string>('Kelompok Kelas VII');
  const [activeSlot, setActiveSlot] = useState<SecondarySlotId>('jingga');
  const [chosenPair, setChosenPair] = useState<FormulaPairId>('merah-kuning');
  const [chosenRatio, setChosenRatio] = useState<RatioOption>('1:1');

  const [placedSlots, setPlacedSlots] = useState<Record<SecondarySlotId, boolean>>(() => ({
    jingga: isCompleted,
    hijau: isCompleted,
    ungu: isCompleted,
  }));

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const selectedKit = useMemo(
    () => BUDGET_KITS.find((k) => k.id === selectedKitId) || BUDGET_KITS[0],
    [selectedKitId]
  );

  const savingsRp = selectedKit.commercialSixColorCost - selectedKit.totalCost;
  const savingsPct = Math.round((savingsRp / selectedKit.commercialSixColorCost) * 100);

  const customFillMap = useMemo(() => {
    const map: Partial<Record<SectorId, { hex: string; label?: string; filled: boolean }>> = {
      merah: { hex: '#E11D48', label: 'Merah', filled: true },
      kuning: { hex: '#EAB308', label: 'Kuning', filled: true },
      biru: { hex: '#2563EB', label: 'Biru', filled: true },
      jingga: {
        hex: SLOT_CONFIG.jingga.hex,
        label: 'Jingga',
        filled: placedSlots.jingga,
      },
      hijau: {
        hex: SLOT_CONFIG.hijau.hex,
        label: 'Hijau',
        filled: placedSlots.hijau,
      },
      ungu: {
        hex: SLOT_CONFIG.ungu.hex,
        label: 'Ungu',
        filled: placedSlots.ungu,
      },
    };
    return map;
  }, [placedSlots]);

  const placedCount = Object.values(placedSlots).filter(Boolean).length;
  const allPlaced = placedCount === 3;

  const handleSelectWheelSector = (sector: ColorSector) => {
    if (sector.category === 'Sekunder') {
      setActiveSlot(sector.id as SecondarySlotId);
      setFeedback(null);
    }
  };

  const handleApplyToSlot = () => {
    const slotRule = SLOT_CONFIG[activeSlot];

    if (chosenPair !== slotRule.expectedPair) {
      setFeedback({
        type: 'error',
        message: `Posisi sudut ${slotRule.angle}° berada ${slotRule.betweenLabel.toLowerCase()}. Pilih pasangan bahan yang tepat mengapit sudut ini!`,
      });
      return;
    }

    if (chosenRatio !== '1:1') {
      setFeedback({
        type: 'error',
        message: `Rasio ${chosenRatio} membuat salah satu warna primer terlalu dominan. Ubah ke rasio seimbang 1 : 1 agar warna sekunder ${slotRule.expectedName} murni.`,
      });
      return;
    }

    const updated = { ...placedSlots, [activeSlot]: true };
    setPlacedSlots(updated);

    const nextEmpty = (['jingga', 'hijau', 'ungu'] as SecondarySlotId[]).find(
      (id) => !updated[id]
    );

    if (nextEmpty) {
      setActiveSlot(nextEmpty);
      setFeedback({
        type: 'success',
        message: `Tepat! Sektor ${slotRule.angle}° berhasil diisi warna ${slotRule.expectedName}. Lanjutkan merancang sektor ${SLOT_CONFIG[nextEmpty].angle}°.`,
      });
    } else {
      onComplete();
      setFeedback({
        type: 'success',
        message:
          'Rancangan selesai! Seluruh 6 sektor diagram lingkaran warna telah terpasang akurat hanya dari 3 bahan lukis murah.',
      });
    }
  };

  const handleResetDesign = () => {
    setPlacedSlots({ jingga: false, hijau: false, ungu: false });
    setActiveSlot('jingga');
    setChosenPair('merah-kuning');
    setChosenRatio('1:1');
    setFeedback(null);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Subheader with Kembali ke Beranda */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-blue-700">Bagian 03</span>
            <span aria-hidden="true">·</span>
            <span>Proyek Rekayasa & Desain STEM</span>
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
            Rancang Warna Sekunder
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Buktikan solusi masalah Beranda: pilih paket bahan lukis murah, lalu rakit posisi 3
            warna sekunder pada diagram lingkaran warna bersudut 60°.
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

      {/* Step 1: Select Affordable Material Kit */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Langkah 1 · Pilih Paket Bahan Lukis Murah
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Cukup pilih 1 paket bahan primer (Merah, Kuning, Biru) untuk menghasilkan seluruh 6
              warna diagram.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="designer-name" className="text-xs font-medium text-slate-600">
              Perancang:
            </label>
            <input
              id="designer-name"
              type="text"
              value={designerName}
              onChange={(e) => setDesignerName(e.target.value)}
              maxLength={40}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-lg bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BUDGET_KITS.map((kit) => {
            const active = kit.id === selectedKitId;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => setSelectedKitId(kit.id)}
                className={`text-left rounded-xl p-5 border transition-colors flex flex-col justify-between space-y-3 ${
                  active
                    ? 'border-blue-700 bg-blue-50/50 ring-1 ring-blue-700'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                      Rp {kit.totalCost.toLocaleString('id-ID')}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {active ? 'Dipilih' : 'Pilih Paket'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900">{kit.name}</h3>
                  <p className="text-xs text-slate-600">{kit.subtitle}</p>
                </div>

                <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-200/70">
                  <p>
                    <span className="font-semibold text-slate-800">Merah:</span> {kit.materials.merah}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Kuning:</span>{' '}
                    {kit.materials.kuning}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Biru:</span> {kit.materials.biru}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Interactive Diagram Assembly */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Live Blueprint Canvas */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Langkah 2 · Rakit Diagram Lingkaran Warna
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Terpasang: {3 + placedCount}/6 sektor (3 primer + {placedCount} sekunder)
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetDesign}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Rancangan</span>
            </button>
          </div>

          <ColorWheelSvg
            selectedId={activeSlot}
            onSelectSector={handleSelectWheelSector}
            customFillMap={customFillMap}
            size={340}
          />

          <p className="text-xs text-center text-slate-500">
            Klik slot bertanda <span className="font-mono font-semibold">?</span> (60°, 180°, atau
            300°) pada diagram atau pilih dari daftar di kanan.
          </p>
        </div>

        {/* Control & Budget Verification Deck */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Hammer className="w-5 h-5 text-blue-700" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Panel Rakitan Sektor Sekunder
              </h3>
            </div>

            {/* Slot selector */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">
                1. Pilih Posisi Sektor yang Akan Diisi:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(['jingga', 'hijau', 'ungu'] as SecondarySlotId[]).map((slotId) => {
                  const cfg = SLOT_CONFIG[slotId];
                  const filled = placedSlots[slotId];
                  const isActive = activeSlot === slotId;
                  return (
                    <button
                      key={slotId}
                      type="button"
                      onClick={() => {
                        setActiveSlot(slotId);
                        setFeedback(null);
                      }}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        isActive
                          ? 'border-blue-700 bg-blue-50/70'
                          : filled
                          ? 'border-emerald-200 bg-emerald-50/60'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                          Sudut {cfg.angle}°
                        </span>
                        {filled && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        {filled ? cfg.expectedName : 'Slot Kosong (?)'}
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-600 pt-1">
                Petunjuk posisi:{' '}
                <span className="font-semibold text-slate-900">
                  {SLOT_CONFIG[activeSlot].betweenLabel}
                </span>
              </p>
            </div>

            {/* Mixing Formula choice */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">
                2. Pilih Pasangan Bahan Warna Primer ({selectedKit.name}):
              </p>
              <div className="grid grid-cols-1 gap-2">
                {FORMULA_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChosenPair(opt.id)}
                    className={`px-4 py-2.5 rounded-lg border text-sm font-medium text-left flex items-center justify-between transition-colors ${
                      chosenPair === opt.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className="text-xs opacity-80">→ {opt.resultName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Ratio choice */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">
                3. Tentukan Rasio Takaran Campuran:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(['1:1', '2:1', '3:1'] as RatioOption[]).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setChosenRatio(ratio)}
                    className={`py-2 px-3 rounded-lg border font-mono text-sm font-semibold transition-colors tabular-nums ${
                      chosenRatio === ratio
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyToSlot}
              className="w-full py-3 px-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm rounded-lg transition-colors min-h-[44px]"
            >
              Pasang Campuran ke Sektor {SLOT_CONFIG[activeSlot].angle}°
            </button>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl p-4 border text-sm ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                {feedback.message}
              </div>
            )}
          </div>

          {/* Engineering & Budget Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-700" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Ringkasan Anggaran & Kelayakan STEM
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <p className="text-xs text-slate-500">Total Biaya</p>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  Rp {selectedKit.totalCost.toLocaleString('id-ID')}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <p className="text-xs text-slate-500">Hemat Biaya</p>
                <p className="font-mono text-base font-bold text-emerald-700 tabular-nums mt-0.5">
                  {savingsPct}%
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <p className="text-xs text-slate-500">Sudut Sektor</p>
                <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  6 × 60°
                </p>
              </div>
            </div>

            <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <p>
                <span className="font-semibold text-slate-900">Media & Alat ({designerName}):</span>{' '}
                {selectedKit.materials.media}.
              </p>
              <p>
                <span className="font-semibold text-slate-900">Kesimpulan Masalah Beranda:</span>{' '}
                {allPlaced
                  ? `Terbukti! ${designerName} dapat membuat diagram 6 warna lengkap hanya dengan Rp ${selectedKit.totalCost.toLocaleString('id-ID')} (hemat Rp ${savingsRp.toLocaleString('id-ID')} dibanding membeli 6 cat jadi).`
                  : 'Pasang ketiga sektor warna sekunder di atas untuk memverifikasi kesimpulan rancanganmu.'}
              </p>
            </div>
          </div>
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
              disabled={!allPlaced}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors min-h-[42px] ${
                allPlaced
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Tandai Bagian 3 Selesai</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (allPlaced && !isCompleted) onComplete();
              onNextPart();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[42px]"
          >
            <span>Lanjut ke Bagian 04: Kuis Warna Sekunder</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </footer>
    </main>
  );
};
