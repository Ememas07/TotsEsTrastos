import { getLocalEsLinks } from '../data/stores';
import { usePrinterImage } from '../hooks/usePrinterImage';
import { useI18n } from '../i18n/I18nContext';
import type { Printer } from '../types/printer';

interface CompareMatrixProps {
  printers: Printer[];
  onLoadPreset: (ids: string[]) => void;
  onClear: () => void;
  onRemove: (id: string) => void;
}

function CompareHeaderCell({
  printer: p,
  onRemove,
}: {
  printer: Printer;
  onRemove: (id: string) => void;
}) {
  const { t } = useI18n();
  const { src, onError } = usePrinterImage(p);
  const esFirst = getLocalEsLinks(p)[0];

  return (
    <th className="p-3 align-top">
      <div className="studio-bg rounded-xl p-2 h-28 flex items-center justify-center mb-2 border border-slate-800">
        <img src={src} alt={p.name} onError={onError} className="max-h-24 object-contain" />
      </div>
      <div className="text-sm font-bold text-white">{p.name}</div>
      <div className="flex flex-wrap gap-1.5 mt-2">
        <a
          href={p.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[10px]"
        >
          {t('btnOfficialEu')}
        </a>
        {esFirst && (
          <a
            href={esFirst.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 rounded-lg bg-amber-500/20 text-amber-200 border border-amber-500/40 font-semibold text-[10px]"
          >
            {esFirst.short} ES ↗
          </a>
        )}
        <button
          type="button"
          onClick={() => onRemove(p.id)}
          className="px-2 py-1 rounded-lg bg-slate-900 text-rose-400 border border-slate-800 text-[10px]"
        >
          ✕
        </button>
      </div>
    </th>
  );
}

interface MatrixRow {
  label: string;
  render: (p: Printer) => string;
  isWinner: (p: Printer) => boolean;
}

export function CompareMatrix({
  printers,
  onLoadPreset,
  onClear,
  onRemove,
}: CompareMatrixProps) {
  const { t, fmtEur, fmtDec } = useI18n();

  const minPrice = printers.length > 0 ? Math.min(...printers.map((p) => p.price)) : 0;
  const maxVol = printers.length > 0 ? Math.max(...printers.map((p) => p.x * p.y * p.z)) : 0;
  const maxNozzle = printers.length > 0 ? Math.max(...printers.map((p) => p.nozzleTemp)) : 0;
  const maxChamber = printers.length > 0 ? Math.max(...printers.map((p) => p.chamberTemp)) : 0;
  const maxSpeed = printers.length > 0 ? Math.max(...printers.map((p) => p.speed)) : 0;

  const rows: MatrixRow[] = [
    {
      label: t('rowBase'),
      render: (p) => fmtEur(p.price),
      isWinner: (p) => p.price === minPrice,
    },
    {
      label: t('rowCombo'),
      render: (p) =>
        p.comboPrice !== null ? `${fmtEur(p.comboPrice)} (${p.comboLabel ?? ''})` : t('notAvail'),
      isWinner: () => false,
    },
    {
      label: t('rowVol'),
      render: (p) => `${p.x}×${p.y}×${p.z} mm (${fmtDec((p.x * p.y * p.z) / 1e6)} L)`,
      isWinner: (p) => p.x * p.y * p.z === maxVol,
    },
    {
      label: t('rowKin'),
      render: (p) => (p.kin === 'CoreXY' ? t('kinCoreXY') : t('kinBedslinger')),
      isWinner: (p) => p.kin === 'CoreXY',
    },
    {
      label: t('rowEnc'),
      render: (p) =>
        p.enc === 'active'
          ? `${t('chamberActive')} ${p.chamberTemp}°C`
          : p.enc === 'enclosed'
            ? `${t('chamberPassive')} ~${p.chamberTemp}°C`
            : t('badgeOpen'),
      isWinner: (p) => p.chamberTemp === maxChamber && maxChamber > 0,
    },
    {
      label: t('rowTemp'),
      render: (p) => `${p.nozzleTemp}°C / ${p.bedTemp}°C`,
      isWinner: (p) => p.nozzleTemp === maxNozzle,
    },
    {
      label: t('rowSpeed'),
      render: (p) => `${p.speed} mm/s · ${(p.accel / 1000).toFixed(0)}k`,
      isWinner: (p) => p.speed === maxSpeed,
    },
    {
      label: t('rowMm'),
      render: (p) =>
        p.mm === 'toolchanger'
          ? t('mmValTool')
          : p.mm === 'mmu'
            ? t('mmValMmu')
            : t('mmValSingle'),
      isWinner: (p) => p.mm === 'toolchanger',
    },
    {
      label: t('rowFw'),
      render: (p) =>
        p.fw === 'open' ? t('fwValOpen') : p.fw === 'semi' ? t('fwValSemi') : t('fwValClosed'),
      isWinner: (p) => p.fw === 'open',
    },
    {
      label: t('rowMats'),
      render: (p) => p.materials.join(', '),
      isWinner: () => false,
    },
  ];

  return (
    <section className="space-y-4">
      <div className="bg-slate-925 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">{t('compareTitle')}</h2>
            <p className="text-xs text-slate-400">{t('compareSub')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onLoadPreset(['bambu-p2s', 'elegoo-cc2', 'creality-k2', 'anycubic-s1'])}
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300"
            >
              {t('preset1')}
            </button>
            <button
              type="button"
              onClick={() =>
                onLoadPreset(['snapmaker-u1', 'bambu-x2d', 'bambu-p2s', 'prusa-core-one-kit'])
              }
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-300"
            >
              {t('preset2')}
            </button>
            <button
              type="button"
              onClick={() =>
                onLoadPreset(['qidi-q2', 'qidi-q1-pro', 'anycubic-s1-max', 'prusa-core-one-kit'])
              }
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-orange-300"
            >
              {t('preset3')}
            </button>
            <button
              type="button"
              onClick={() =>
                onLoadPreset(['sovol-sv08', 'anycubic-k3-max-v2', 'creality-k2-plus', 'elegoo-n4-max'])
              }
              className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-300"
            >
              {t('preset4')}
            </button>
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 py-1.5 text-xs rounded-lg bg-rose-950/50 hover:bg-rose-900/60 border border-rose-800/60 text-rose-300"
            >
              {t('clearBtn')}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {printers.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">{t('compareEmpty')}</div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="p-3 text-xs uppercase text-slate-400 w-44">{t('specCol')}</th>
                  {printers.map((p) => (
                    <CompareHeaderCell key={p.id} printer={p} onRemove={onRemove} />
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="p-3 font-semibold text-slate-400">{row.label}</td>
                    {printers.map((p) => {
                      const win = row.isWinner(p);
                      return (
                        <td
                          key={p.id}
                          className={`p-3 ${
                            win ? 'text-emerald-400 font-bold bg-emerald-500/5' : 'text-slate-200'
                          }`}
                        >
                          {row.render(p)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
