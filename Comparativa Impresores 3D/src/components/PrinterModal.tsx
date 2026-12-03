import { useEffect } from 'react';
import { getLocalEsLinks } from '../data/stores';
import { usePrinterImage } from '../hooks/usePrinterImage';
import { useI18n } from '../i18n/I18nContext';
import type { Printer } from '../types/printer';

interface PrinterModalProps {
  printer: Printer | null;
  onClose: () => void;
}

function PrinterModalContent({ printer: p, onClose }: { printer: Printer; onClose: () => void }) {
  const { t, loc, fmtEur, fmtDec } = useI18n();
  const { src, onError } = usePrinterImage(p);

  const volL = fmtDec((p.x * p.y * p.z) / 1e6);
  const esLinks = getLocalEsLinks(p);
  const kinLabel = p.kin === 'CoreXY' ? t('kinCoreXY') : t('kinBedslingerFull');
  const chamberTxt =
    p.enc === 'active'
      ? `${t('chamberActive')} ${p.chamberTemp}°C`
      : p.enc === 'enclosed'
        ? `${t('chamberPassive')} (~${p.chamberTemp}°C)`
        : t('chamberOpen');

  return (
    <>
      <div className="relative studio-bg p-6 border-b border-slate-800 flex flex-col sm:flex-row items-center gap-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center"
        >
          ✕
        </button>
        <div className="w-48 h-44 shrink-0 flex items-center justify-center">
          <img
            src={src}
            alt={p.name}
            onError={onError}
            className="max-h-44 max-w-full object-contain drop-shadow-2xl"
          />
        </div>
        <div className="space-y-2 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            {p.brand} · {kinLabel}
          </span>
          <h2 className="text-2xl font-extrabold text-white">{p.name}</h2>
          <p className="text-xs text-slate-300 leading-relaxed">{loc(p.verdict)}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
            <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-sm">
              {t('lblBasePrice')}: {fmtEur(p.price)}
            </span>
            {p.comboPrice !== null && (
              <span className="px-3 py-1 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-200 font-bold text-sm">
                {p.comboLabel}: {fmtEur(p.comboPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            {t('modalOfficialTitle')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <a
              href={p.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"
            >
              {t('modalBuyEu')}
            </a>
            <a
              href={p.comboUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-purple-600/85 hover:bg-purple-500 text-white font-bold text-xs transition"
            >
              {p.comboPrice !== null ? t('modalBuyCombo') : t('modalBuyBundles')}
            </a>
            <a
              href={p.materialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-cyan-300 font-bold text-xs transition"
            >
              {t('modalParts')}
            </a>
          </div>
        </div>

        <div className="bg-amber-950/15 border border-amber-500/30 rounded-xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {t('modalEsTitle')}
            </h3>
            <span className="text-[10px] text-slate-400">{t('modalEsSub')}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {esLinks.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-amber-500/40 text-amber-200 font-semibold text-xs transition"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400">{t('modalVol')}</div>
            <div className="font-bold text-white mt-0.5">
              {p.x}×{p.y}×{p.z} mm ({volL} L)
            </div>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400">{t('lblNozzleBed')}</div>
            <div className="font-bold text-orange-300 mt-0.5">
              {p.nozzleTemp}°C / {p.bedTemp}°C
            </div>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400">{t('modalChamber')}</div>
            <div className="font-bold text-white mt-0.5">{chamberTxt}</div>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-400">{t('modalSpeed')}</div>
            <div className="font-bold text-cyan-300 mt-0.5">
              {p.speed} mm/s · {(p.accel / 1000).toFixed(0)}k
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-slate-400 mb-2">{t('modalMats')}</div>
          <div className="flex flex-wrap gap-1.5">
            {p.materials.map((m) => (
              <span
                key={m}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-emerald-300"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-4">
            <h4 className="text-xs font-bold uppercase text-emerald-400 mb-2">
              {t('modalPros')}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {loc(p.pros).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4">
            <h4 className="text-xs font-bold uppercase text-rose-400 mb-2">{t('modalCons')}</h4>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {loc(p.cons).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export function PrinterModal({ printer, onClose }: PrinterModalProps) {
  useEffect(() => {
    if (!printer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [printer, onClose]);

  if (!printer) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-slate-925 border border-slate-700/80 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <PrinterModalContent key={printer.id} printer={printer} onClose={onClose} />
      </div>
    </div>
  );
}
