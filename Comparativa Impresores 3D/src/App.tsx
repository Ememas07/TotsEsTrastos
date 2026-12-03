import { useMemo, useState } from 'react';
import { CompareBar } from './components/CompareBar';
import { CompareMatrix } from './components/CompareMatrix';
import { FilterSidebar } from './components/FilterSidebar';
import { Header } from './components/Header';
import { MarketMap } from './components/MarketMap';
import { MarketStudy } from './components/MarketStudy';
import { PrinterCard } from './components/PrinterCard';
import { PrinterModal } from './components/PrinterModal';
import { PRINTERS } from './data/printers';
import { useI18n } from './i18n/I18nContext';
import type { FilterState, Printer, SortOption, TabId } from './types/printer';
import { DEFAULT_FILTERS, filterPrinters, sortPrinters } from './utils/filters';

export function App() {
  const { lang, t } = useI18n();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [currentTab, setCurrentTab] = useState<TabId>('catalog');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const filteredPrinters = useMemo(() => {
    const filtered = filterPrinters(PRINTERS, filters, lang);
    return sortPrinters(filtered, filters.sort, filters.useCombo);
  }, [filters, lang]);

  const comparedPrinters = useMemo(() => {
    const result: Printer[] = [];
    for (const id of compareIds) {
      const found = PRINTERS.find((p) => p.id === id);
      if (found) result.push(found);
    }
    return result;
  }, [compareIds]);

  const activeModalPrinter = useMemo(
    () => (activeModalId ? PRINTERS.find((p) => p.id === activeModalId) ?? null : null),
    [activeModalId],
  );

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        window.alert(t('compareMaxAlert'));
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleLoadPreset = (ids: string[]) => {
    setCompareIds(ids.filter((id) => PRINTERS.some((p) => p.id === id)));
  };

  const handleClearCompare = () => {
    setCompareIds([]);
  };

  return (
    <>
      <Header
        totalCount={PRINTERS.length}
        matchCount={filteredPrinters.length}
        compareCount={compareIds.length}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
      />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row gap-6">
        {currentTab !== 'study' && (
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
          />
        )}

        <main className="flex-1 min-w-0">
          {currentTab === 'catalog' && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-925 border border-slate-800/80 rounded-2xl px-4 py-3">
                <div className="text-xs sm:text-sm text-slate-300">
                  <span>{t('showingPrefix')}</span>{' '}
                  <strong className="text-white">{filteredPrinters.length}</strong>{' '}
                  <span>{t('showingMid')}</span> <span>{PRINTERS.length}</span>{' '}
                  <span>{t('showingSuffix')}</span>
                  {filters.useCombo && (
                    <span className="ml-2 px-2 py-0.5 text-[11px] rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {t('comboPill')}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs text-slate-400">{t('sortLabel')}</label>
                  <select
                    value={filters.sort}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))
                    }
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value="price-asc">{t('sortPriceAsc')}</option>
                    <option value="price-desc">{t('sortPriceDesc')}</option>
                    <option value="vol-desc">{t('sortVolDesc')}</option>
                    <option value="temp-desc">{t('sortTempDesc')}</option>
                    <option value="speed-desc">{t('sortSpeedDesc')}</option>
                  </select>
                </div>
              </div>

              {filteredPrinters.length === 0 ? (
                <div className="bg-slate-925 border border-slate-800 rounded-2xl p-10 text-center space-y-3">
                  <p className="text-slate-300 font-semibold">{t('noMatchTitle')}</p>
                  <p className="text-xs text-slate-400">{t('noMatchSub')}</p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    {t('resetBtn')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredPrinters.map((printer) => (
                    <PrinterCard
                      key={printer.id}
                      printer={printer}
                      useCombo={filters.useCombo}
                      isCompared={compareIds.includes(printer.id)}
                      onOpenModal={setActiveModalId}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {currentTab === 'map' && (
            <MarketMap
              printers={filteredPrinters}
              useCombo={filters.useCombo}
              onSelectPrinter={setActiveModalId}
            />
          )}

          {currentTab === 'compare' && (
            <CompareMatrix
              printers={comparedPrinters}
              onLoadPreset={handleLoadPreset}
              onClear={handleClearCompare}
              onRemove={handleToggleCompare}
            />
          )}

          {currentTab === 'study' && <MarketStudy />}
        </main>
      </div>

      <CompareBar
        printers={comparedPrinters}
        visible={currentTab !== 'compare'}
        onRemove={handleToggleCompare}
        onOpenMatrix={() => setCurrentTab('compare')}
      />

      <PrinterModal
        printer={activeModalPrinter}
        onClose={() => setActiveModalId(null)}
      />
    </>
  );
}

export default App;
