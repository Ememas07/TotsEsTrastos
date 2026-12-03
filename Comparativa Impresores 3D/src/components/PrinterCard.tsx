import { getLocalEsLinks } from '../data/stores';
import { usePrinterImage } from '../hooks/usePrinterImage';
import { useI18n } from '../i18n/I18nContext';
import type { Printer } from '../types/printer';
import { getEffectivePrice } from '../utils/filters';

interface PrinterCardProps {
  printer: Printer;
  useCombo: boolean;
  isCompared: boolean;
  onOpenModal: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

export function PrinterCard({
  printer: p,
  useCombo,
  isCompared,
  onOpenModal,
  onToggleCompare,
}: PrinterCardProps) {
  const { t, loc, fmtEur, fmtDec } = useI18n();
  const { src, isFallback, onError } = usePrinterImage(p);

  const effPrice = getEffectivePrice(p, useCombo);
  const volL = fmtDec((p.x * p.y * p.z) / 1e6);
  const esLinks = getLocalEsLinks(p);

  const fwLabel =
    p.fw === 'open' ? t('fwValOpen') : p.fw === 'semi' ? t('fwValSemi') : t('fwValClosed');
  const kinLabel = p.kin === 'CoreXY' ? t('kinCoreXY') : t('kinBedslinger');

  return (
    <article className="printer-card bg-slate-925 border border-slate-800/90 hover:border-emerald-500/50 rounded-2xl overflow-hidden flex flex-col transition shadow-lg">
      <div
        className="relative h-48 studio-bg flex items-center justify-center p-4 cursor-pointer overflow-hidden border-b border-slate-800/80"
        onClick={() => onOpenModal(p.id)}
      >
        <img
          src={src}
          alt={p.name}
          loading="lazy"
          onError={onError}
          className={`printer-img max-h-40 max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] ${
            isFallback ? 'opacity-85' : ''
          }`}
        />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-slate-950/85 text-slate-200 border border-slate-700/80">
            {p.brand}
          </span>
          {p.price > 1000 && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-amber-500/25 text-amber-300 border border-amber-500/40">
              {t('stretchBtn')}
            </span>
          )}
        </div>
        <div className="absolute top-2.5 right-2.5 bg-slate-950/90 border border-emerald-500/40 rounded-xl px-2.5 py-1 text-right shadow">
          <div className="text-base font-extrabold text-emerald-400 leading-none">
            {fmtEur(effPrice)}
          </div>
          <div className="text-[9px] text-slate-400 mt-0.5">
            {useCombo && p.comboPrice !== null ? t('lblComboPrice') : t('lblBasePrice')}
          </div>
        </div>
        <div className="absolute bottom-2 left-2.5 flex flex-wrap gap-1">
          {p.enc === 'active' ? (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40">
              {t('badgeActiveChamber')} {p.chamberTemp}°C
            </span>
          ) : p.enc === 'enclosed' ? (
            <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {t('badgeEnclosed')}
            </span>
          ) : (
            <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              {t('badgeOpen')}
            </span>
          )}

          {p.mm === 'toolchanger' && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
              {t('badgeToolchanger')}
            </span>
          )}
          {p.mm === 'mmu' && (
            <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              {t('badgeMulticolor')}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="text-sm font-bold text-white leading-snug cursor-pointer hover:text-emerald-400 transition"
              onClick={() => onOpenModal(p.id)}
            >
              {p.name}
            </h3>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
              {kinLabel}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center bg-slate-900/70 rounded-xl p-2 border border-slate-800/80">
            <div>
              <div className="text-[10px] text-slate-400">{t('lblVol')}</div>
              <div className="text-xs font-bold text-white">
                {p.x}×{p.y}×{p.z}
              </div>
              <div className="text-[9px] text-slate-500">{volL} L</div>
            </div>
            <div className="border-x border-slate-800">
              <div className="text-[10px] text-slate-400">{t('lblNozzleBed')}</div>
              <div className="text-xs font-bold text-orange-300">{p.nozzleTemp}°C</div>
              <div className="text-[9px] text-slate-500">
                {t('lblBed')} {p.bedTemp}°C
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">{t('lblFw')}</div>
              <div
                className={`text-xs font-bold ${
                  p.fw === 'open'
                    ? 'text-cyan-400'
                    : p.fw === 'semi'
                      ? 'text-amber-300'
                      : 'text-slate-300'
                }`}
              >
                {fwLabel}
              </div>
              <div className="text-[9px] text-slate-500">{p.speed} mm/s</div>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{loc(p.verdict)}</p>
          {p.comboPrice !== null && (
            <div className="text-[11px] text-purple-300 bg-purple-950/30 border border-purple-800/40 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
              <span className="truncate mr-2">{p.comboLabel}</span>
              <strong className="shrink-0">{fmtEur(p.comboPrice)}</strong>
            </div>
          )}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800/80">
          <div className="grid grid-cols-2 gap-1.5">
            <a
              href={p.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition"
            >
              {t('btnOfficialEu')}
            </a>
            <a
              href={p.comboPrice !== null ? p.comboUrl : p.materialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-semibold text-[11px] transition"
            >
              {p.comboPrice !== null ? t('btnComboKit') : t('btnFilaments')}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-slate-900/75 border border-slate-800/90 rounded-lg px-2 py-1.5">
            <span className="text-[10px] font-bold text-amber-300 mr-0.5">ES:</span>
            {esLinks.slice(0, 3).map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-amber-500/20 hover:text-amber-200 border border-slate-700/80 text-[10px] text-slate-300 transition"
              >
                {s.short} ↗
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <a
              href={p.materialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-slate-400 hover:text-emerald-400 transition"
            >
              {t('btnOfficialMats')}
            </a>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenModal(p.id)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700"
              >
                {t('btnSpecs')}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompare(p.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  isCompared
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {isCompared ? t('btnAdded') : t('btnAddCompare')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
