import { useI18n } from '../i18n/I18nContext';
import type { Printer } from '../types/printer';

interface CompareBarProps {
  printers: Printer[];
  visible: boolean;
  onRemove: (id: string) => void;
  onOpenMatrix: () => void;
}

export function CompareBar({ printers, visible, onRemove, onOpenMatrix }: CompareBarProps) {
  const { t } = useI18n();

  if (!visible || printers.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 backdrop-blur-md border border-emerald-500/40 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center gap-3 max-w-[95vw]">
      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider shrink-0">
        {t('barCompare')}
      </span>
      <div className="flex items-center gap-2 overflow-x-auto">
        {printers.map((p) => (
          <span
            key={p.id}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white shrink-0"
          >
            {p.name}
            <button
              type="button"
              onClick={() => onRemove(p.id)}
              className="text-slate-400 hover:text-rose-400"
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onOpenMatrix}
        className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0"
      >
        {t('openMatrix')}
      </button>
    </div>
  );
}
