import { useI18n } from '../i18n/I18nContext';
import type { Locale, TabId } from '../types/printer';

interface HeaderProps {
  totalCount: number;
  matchCount: number;
  compareCount: number;
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const LOCALES: Locale[] = ['es', 'ca', 'en'];

export function Header({
  totalCount,
  matchCount,
  compareCount,
  currentTab,
  onTabChange,
}: HeaderProps) {
  const { lang, setLang, t } = useI18n();

  const tabClass = (tab: TabId) =>
    currentTab === tab
      ? 'px-3 py-1.5 text-xs sm:text-sm font-bold rounded-lg bg-emerald-500 text-slate-950 transition'
      : 'px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-900/30">
            <svg
              className="w-6 h-6 text-slate-950"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                <span>{t('appTitle')}</span> <span className="text-emerald-400">2026</span>
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {t('regionBadge')}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              <span>{totalCount}</span> <span>{t('appSubtitle')}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center gap-0.5 bg-slate-900 p-1 rounded-xl border border-slate-800"
            role="group"
            aria-label="Language"
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={
                  lang === code
                    ? 'px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-500 text-slate-950 transition'
                    : 'px-2.5 py-1 text-[11px] font-bold rounded-lg text-slate-400 hover:text-white transition'
                }
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <nav className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            <button type="button" onClick={() => onTabChange('catalog')} className={tabClass('catalog')}>
              {t('tabCatalog')} ({matchCount})
            </button>
            <button type="button" onClick={() => onTabChange('map')} className={tabClass('map')}>
              {t('tabMap')}
            </button>
            <button type="button" onClick={() => onTabChange('compare')} className={tabClass('compare')}>
              {t('tabCompare')} ({compareCount})
            </button>
            <button type="button" onClick={() => onTabChange('study')} className={tabClass('study')}>
              {t('tabStudy')}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
