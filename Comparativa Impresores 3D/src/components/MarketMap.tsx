import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useI18n } from '../i18n/I18nContext';
import type { Printer } from '../types/printer';
import { getEffectivePrice } from '../utils/filters';

type MapAxis = 'vol' | 'temp';

interface MarketMapProps {
  printers: Printer[];
  useCombo: boolean;
  onSelectPrinter: (id: string) => void;
}

interface TooltipState {
  printer: Printer;
  left: number;
  top: number;
}

export function MarketMap({ printers, useCombo, onSelectPrinter }: MarketMapProps) {
  const { t, fmtEur, fmtDec } = useI18n();
  const [mapAxis, setMapAxis] = useState<MapAxis>('vol');
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const W = 920;
  const H = 480;
  const pad = { l: 64, r: 30, t: 28, b: 52 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const maxX = Math.max(1100, ...printers.map((p) => getEffectivePrice(p, useCombo)), 400);
  const minX = 120;
  const maxY = mapAxis === 'vol' ? 130 : 380;
  const minY = mapAxis === 'vol' ? 0 : 240;

  const scaleX = (v: number) => pad.l + ((v - minX) / (maxX - minX)) * plotW;
  const scaleY = (v: number) => pad.t + plotH - ((v - minY) / (maxY - minY)) * plotH;

  const gridTicks = [0, 1, 2, 3, 4, 5];

  const handleMouseEnter = (e: MouseEvent<SVGGElement>, printer: Printer) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const left = Math.min(rect.width - 230, Math.max(10, e.clientX - rect.left + 14));
    const top = Math.max(10, e.clientY - rect.top - 20);
    setTooltip({ printer, left, top });
  };

  return (
    <section className="space-y-4">
      <div className="bg-slate-925 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">{t('mapTitle')}</h2>
            <p className="text-xs text-slate-400">{t('mapSub')}</p>
          </div>
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setMapAxis('vol')}
              className={
                mapAxis === 'vol'
                  ? 'px-3 py-1.5 rounded-lg font-semibold bg-emerald-500 text-slate-950'
                  : 'px-3 py-1.5 rounded-lg font-semibold text-slate-300 hover:text-white'
              }
            >
              {t('mapBtnVol')}
            </button>
            <button
              type="button"
              onClick={() => setMapAxis('temp')}
              className={
                mapAxis === 'temp'
                  ? 'px-3 py-1.5 rounded-lg font-semibold bg-emerald-500 text-slate-950'
                  : 'px-3 py-1.5 rounded-lg font-semibold text-slate-300 hover:text-white'
              }
            >
              {t('mapBtnTemp')}
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative w-full overflow-x-auto bg-slate-950 rounded-xl border border-slate-800 p-2"
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[680px] h-auto">
            {gridTicks.map((i) => {
              const xv = minX + ((maxX - minX) * i) / 5;
              const x = scaleX(xv);
              const yv = minY + ((maxY - minY) * i) / 5;
              const y = scaleY(yv);
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={pad.t}
                    x2={x}
                    y2={pad.t + plotH}
                    stroke="#1e293b"
                    strokeDasharray="4 4"
                  />
                  <text x={x} y={H - 22} textAnchor="middle" fill="#94a3b8" fontSize="11">
                    {fmtEur(Math.round(xv))}
                  </text>
                  <line
                    x1={pad.l}
                    y1={y}
                    x2={pad.l + plotW}
                    y2={y}
                    stroke="#1e293b"
                    strokeDasharray="4 4"
                  />
                  <text x={pad.l - 10} y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="11">
                    {Math.round(yv)}
                    {mapAxis === 'vol' ? ' L' : '°C'}
                  </text>
                </g>
              );
            })}

            {maxX >= 1000 && (
              <g>
                <line
                  x1={scaleX(1000)}
                  y1={pad.t}
                  x2={scaleX(1000)}
                  y2={pad.t + plotH}
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text
                  x={scaleX(1000) - 6}
                  y={pad.t + 14}
                  textAnchor="end"
                  fill="#fbbf24"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {t('mapCap')}
                </text>
              </g>
            )}

            <text
              x={pad.l + plotW / 2}
              y={H - 4}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="12"
              fontWeight="bold"
            >
              {t('mapXAxis')}
            </text>
            <text
              x={16}
              y={pad.t + plotH / 2}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="12"
              fontWeight="bold"
              transform={`rotate(-90 16 ${pad.t + plotH / 2})`}
            >
              {mapAxis === 'vol' ? t('mapYVol') : t('mapYTemp')}
            </text>

            {printers.map((p) => {
              const px = scaleX(getEffectivePrice(p, useCombo));
              const py = scaleY(mapAxis === 'vol' ? (p.x * p.y * p.z) / 1e6 : p.nozzleTemp);
              const color =
                p.mm === 'toolchanger'
                  ? '#c084fc'
                  : p.enc === 'active'
                    ? '#fb923c'
                    : p.enc === 'enclosed'
                      ? '#34d399'
                      : '#38bdf8';
              const shortName = p.name
                .replace('Bambu Lab ', '')
                .replace('Original ', '')
                .replace('Creality ', '')
                .replace('Anycubic ', '');

              return (
                <g
                  key={p.id}
                  className="cursor-pointer"
                  onClick={() => onSelectPrinter(p.id)}
                  onMouseEnter={(e) => handleMouseEnter(e, p)}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <circle
                    cx={px}
                    cy={py}
                    r={8}
                    fill={color}
                    fillOpacity={0.25}
                    stroke={color}
                    strokeWidth={2.2}
                  />
                  <circle cx={px} cy={py} r={3.2} fill={color} />
                  <text x={px + 10} y={py + 3} fill="#e2e8f0" fontSize="10" fontWeight="600">
                    {shortName}
                  </text>
                </g>
              );
            })}
          </svg>

          {tooltip && (
            <div
              style={{ left: `${tooltip.left}px`, top: `${tooltip.top}px` }}
              className="pointer-events-none absolute z-30 bg-slate-900/95 border border-slate-700 rounded-xl p-3 shadow-2xl text-xs max-w-xs"
            >
              <div className="font-bold text-white">{tooltip.printer.name}</div>
              <div className="text-emerald-400 font-bold">
                {fmtEur(getEffectivePrice(tooltip.printer, useCombo))}{' '}
                {tooltip.printer.comboPrice !== null
                  ? `(Combo ${fmtEur(tooltip.printer.comboPrice)})`
                  : ''}
              </div>
              <div className="text-slate-300 mt-1">
                {tooltip.printer.x}×{tooltip.printer.y}×{tooltip.printer.z} mm (
                {fmtDec((tooltip.printer.x * tooltip.printer.y * tooltip.printer.z) / 1e6)} L) ·{' '}
                {tooltip.printer.nozzleTemp}°C
              </div>
              <div className="text-[10px] text-cyan-400 mt-1">{t('mapTipCta')}</div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
            <span>{t('legCoreEnclosed')}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-orange-400 inline-block" />
            <span>{t('legActive')}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-purple-400 inline-block" />
            <span>{t('legTool')}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block" />
            <span>{t('legOpen')}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
