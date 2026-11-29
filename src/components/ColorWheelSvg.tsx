import React from 'react';
import { COLOR_SECTORS } from '../data/colorData';
import { ColorSector } from '../types';

export type SectorId = ColorSector['id'];

interface ColorWheelSvgProps {
  selectedId?: SectorId | null;
  onSelectSector?: (sector: ColorSector) => void;
  highlightedCategory?: 'Semua' | 'Primer' | 'Sekunder';
  customFillMap?: Partial<Record<SectorId, { hex: string; label?: string; filled: boolean }>>;
  showAngles?: boolean;
  size?: number;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, rOuter, startAngle);
  const outerEnd = polarToCartesian(cx, cy, rOuter, endAngle);
  const innerEnd = polarToCartesian(cx, cy, rInner, endAngle);
  const innerStart = polarToCartesian(cx, cy, rInner, startAngle);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const ColorWheelSvg: React.FC<ColorWheelSvgProps> = ({
  selectedId,
  onSelectSector,
  highlightedCategory = 'Semua',
  customFillMap,
  showAngles = true,
  size = 340,
}) => {
  const cx = 180;
  const cy = 180;
  const rInner = 54;
  const rOuter = 144;

  return (
    <svg
      viewBox="0 0 360 360"
      style={{ maxWidth: `${size}px` }}
      className="w-full h-auto select-none mx-auto"
      role="img"
      aria-label="Diagram Lingkaran Warna 6 Sektor (60 derajat per bagian)"
    >
      {/* Subtle outer geometry guide circle */}
      <circle
        cx={cx}
        cy={cy}
        r={rOuter + 14}
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {COLOR_SECTORS.map((sector) => {
        const startAngle = sector.angle - 30;
        const endAngle = sector.angle + 30;
        const path = describeDonutSector(cx, cy, rInner, rOuter, startAngle, endAngle);
        const labelPos = polarToCartesian(cx, cy, (rInner + rOuter) / 2, sector.angle);
        const anglePos = polarToCartesian(cx, cy, rOuter + 24, sector.angle);

        const customState = customFillMap?.[sector.id];
        const isFilled = customState ? customState.filled : true;
        const fillHex = customState ? (customState.filled ? customState.hex : '#F1F5F9') : sector.hex;
        const displayLabel = customState
          ? customState.filled
            ? customState.label || sector.name
            : '?'
          : sector.name;

        const isSelected = selectedId === sector.id;
        const isDimmed =
          highlightedCategory !== 'Semua' && sector.category !== highlightedCategory;

        const textColor = !isFilled
          ? '#475569'
          : sector.id === 'kuning'
          ? '#0F172A'
          : '#FFFFFF';

        return (
          <g
            key={sector.id}
            onClick={() => onSelectSector?.(sector)}
            className={onSelectSector ? 'cursor-pointer transition-opacity duration-200' : ''}
            style={{ opacity: isDimmed ? 0.25 : 1 }}
            role={onSelectSector ? 'button' : undefined}
            tabIndex={onSelectSector ? 0 : undefined}
            aria-label={`${sector.name} (${sector.category}, sudut ${sector.angle} derajat)`}
            onKeyDown={(e) => {
              if (onSelectSector && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectSector(sector);
              }
            }}
          >
            <path
              d={path}
              fill={fillHex}
              stroke={isSelected ? '#0F172A' : isFilled ? '#FFFFFF' : '#94A3B8'}
              strokeWidth={isSelected ? 3.5 : 2}
              strokeDasharray={!isFilled ? '5 4' : undefined}
              className="transition-all duration-150 hover:brightness-95"
            />
            <text
              x={labelPos.x}
              y={labelPos.y - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={textColor}
              className="font-display font-bold text-[13px] pointer-events-none"
            >
              {displayLabel}
            </text>
            <text
              x={labelPos.x}
              y={labelPos.y + 12}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={textColor}
              className="font-sans text-[9.5px] font-semibold opacity-90 pointer-events-none"
            >
              {sector.category}
            </text>

            {showAngles && (
              <text
                x={anglePos.x}
                y={anglePos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#475569"
                className="font-mono text-[10px] font-medium pointer-events-none"
              >
                {sector.angle}°
              </text>
            )}
          </g>
        );
      })}

      {/* Center hub */}
      <circle cx={cx} cy={cy} r={rInner - 4} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        className="font-display font-bold text-[12px] fill-slate-900"
      >
        60° / Sektor
      </text>
      <text
        x={cx}
        y={cy + 10}
        textAnchor="middle"
        className="font-mono text-[10px] fill-slate-500"
      >
        360° ÷ 6
      </text>
    </svg>
  );
};
