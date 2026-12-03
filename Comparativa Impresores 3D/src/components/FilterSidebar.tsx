import { ALL_MATERIALS } from '../data/printers';
import { clearPhotoCache, usePhotoStatus } from '../hooks/usePrinterImage';
import { useI18n } from '../i18n/I18nContext';
import type {
  BuildType,
  EnclosureType,
  FilterState,
  FirmwareType,
  Kinematics,
  MaterialName,
  MultiMaterialType,
} from '../types/printer';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (updater: (prev: FilterState) => FilterState) => void;
  onReset: () => void;
}

export function FilterSidebar({ filters, onChange, onReset }: FilterSidebarProps) {
  const { t, fmtEur } = useI18n();
  const photoStatus = usePhotoStatus();

  const photoStatusLabel =
    photoStatus === 'reloading'
      ? t('photoReloading')
      : photoStatus === 'synced'
        ? t('photoSynced')
        : t('photoActive');

  const toggleMaterial = (mat: MaterialName) => {
    onChange((prev) => {
      const exists = prev.materials.includes(mat);
      return {
        ...prev,
        materials: exists
          ? prev.materials.filter((m) => m !== mat)
          : [...prev.materials, mat],
      };
    });
  };

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-4">
      <div className="bg-slate-925 border border-slate-800/90 rounded-2xl p-4 space-y-5 sticky top-20 max-h-[calc(100vh-6.5rem)] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <svg
              className="w-4 h-4 text-emerald-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
              />
            </svg>
            <span>{t('filtersTitle')}</span>
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
          >
            {t('resetBtn')}
          </button>
        </div>

        <div>
          <input
            type="text"
            value={filters.search}
            placeholder={t('searchPlaceholder')}
            onChange={(e) => onChange((prev) => ({ ...prev, search: e.target.value }))}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Budget */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">{t('maxBudget')}</label>
            <span className="text-sm font-bold text-emerald-400">{fmtEur(filters.maxPrice)}</span>
          </div>
          <input
            type="range"
            min={150}
            max={1250}
            step={10}
            value={filters.maxPrice}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
            }
            className="w-full"
          />
          <div className="grid grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={() => onChange((prev) => ({ ...prev, maxPrice: 300 }))}
              className="px-2 py-1 text-[11px] rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/70 text-slate-300"
            >
              ≤300€
            </button>
            <button
              type="button"
              onClick={() => onChange((prev) => ({ ...prev, maxPrice: 500 }))}
              className="px-2 py-1 text-[11px] rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/70 text-slate-300"
            >
              ≤500€
            </button>
            <button
              type="button"
              onClick={() => onChange((prev) => ({ ...prev, maxPrice: 1000 }))}
              className="px-2 py-1 text-[11px] rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300"
            >
              ≤1.000€
            </button>
            <button
              type="button"
              onClick={() => onChange((prev) => ({ ...prev, maxPrice: 1250 }))}
              className="px-2 py-1 text-[11px] rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300"
            >
              {t('stretchBtn')}
            </button>
          </div>
          <label className="flex items-center justify-between gap-2 pt-1 cursor-pointer bg-slate-900/70 p-2.5 rounded-xl border border-slate-800">
            <div>
              <span className="text-xs font-semibold text-white block">{t('useComboTitle')}</span>
              <span className="text-[10px] text-slate-400">{t('useComboSub')}</span>
            </div>
            <input
              type="checkbox"
              checked={filters.useCombo}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, useCombo: e.target.checked }))
              }
              className="w-4 h-4 accent-emerald-500 rounded"
            />
          </label>
        </div>

        {/* Volume */}
        <div className="space-y-3 border-t border-slate-800 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">{t('minVolume')}</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, minXY: 120, minZ: 120 }))}
                className="px-1.5 py-0.5 text-[10px] rounded bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                {t('anyShort')}
              </button>
              <button
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, minXY: 250, minZ: 250 }))}
                className="px-1.5 py-0.5 text-[10px] rounded bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                250³
              </button>
              <button
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, minXY: 300, minZ: 300 }))}
                className="px-1.5 py-0.5 text-[10px] rounded bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
              >
                300³+
              </button>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>{t('minXY')}</span>
              <span className="text-white font-semibold">{filters.minXY} mm</span>
            </div>
            <input
              type="range"
              min={120}
              max={420}
              step={10}
              value={filters.minXY}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, minXY: Number(e.target.value) }))
              }
              className="w-full"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>{t('minZ')}</span>
              <span className="text-white font-semibold">{filters.minZ} mm</span>
            </div>
            <input
              type="range"
              min={120}
              max={450}
              step={10}
              value={filters.minZ}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, minZ: Number(e.target.value) }))
              }
              className="w-full"
            />
          </div>
        </div>

        {/* Nozzle Temp */}
        <div className="space-y-2 border-t border-slate-800 pt-3">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-300">{t('minNozzle')}</span>
            <span className="text-orange-400 font-bold">{filters.minTemp}°C+</span>
          </div>
          <input
            type="range"
            min={250}
            max={350}
            step={10}
            value={filters.minTemp}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, minTemp: Number(e.target.value) }))
            }
            className="w-full"
          />
        </div>

        {/* Materials */}
        <div className="space-y-2 border-t border-slate-800 pt-3">
          <span className="text-xs font-semibold text-slate-300 block">{t('reqMaterials')}</span>
          <div className="flex flex-wrap gap-1.5">
            {ALL_MATERIALS.map((mat) => {
              const active = filters.materials.includes(mat);
              return (
                <button
                  key={mat}
                  type="button"
                  onClick={() => toggleMaterial(mat)}
                  className={
                    active
                      ? 'px-2 py-1 text-[11px] font-bold rounded-lg border border-emerald-400 bg-emerald-500/20 text-emerald-300 transition'
                      : 'px-2 py-1 text-[11px] font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-emerald-500/60 transition'
                  }
                >
                  {mat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-1 gap-2.5 border-t border-slate-800 pt-3">
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              {t('kinLabel')}
            </label>
            <select
              value={filters.kin}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, kin: e.target.value as 'all' | Kinematics }))
              }
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
            >
              <option value="all">{t('kinAll')}</option>
              <option value="CoreXY">CoreXY</option>
              <option value="Bedslinger">{t('kinBed')}</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              {t('encLabel')}
            </label>
            <select
              value={filters.enc}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  enc: e.target.value as 'all' | EnclosureType,
                }))
              }
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
            >
              <option value="all">{t('encAll')}</option>
              <option value="active">{t('encActive')}</option>
              <option value="enclosed">{t('encEnclosed')}</option>
              <option value="open">{t('encOpen')}</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              {t('mmLabel')}
            </label>
            <select
              value={filters.mm}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  mm: e.target.value as 'all' | MultiMaterialType,
                }))
              }
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
            >
              <option value="all">{t('mmAll')}</option>
              <option value="toolchanger">{t('mmTool')}</option>
              <option value="mmu">{t('mmMmu')}</option>
              <option value="single">{t('mmSingle')}</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              {t('fwLabel')}
            </label>
            <select
              value={filters.fw}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, fw: e.target.value as 'all' | FirmwareType }))
              }
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
            >
              <option value="all">{t('fwAll')}</option>
              <option value="open">{t('fwOpen')}</option>
              <option value="semi">{t('fwSemi')}</option>
              <option value="closed">{t('fwClosed')}</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">
              {t('buildLabel')}
            </label>
            <select
              value={filters.build}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, build: e.target.value as 'all' | BuildType }))
              }
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white"
            >
              <option value="all">{t('buildAll')}</option>
              <option value="ready">{t('buildReady')}</option>
              <option value="kit">{t('buildKit')}</option>
            </select>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>{photoStatusLabel}</span>
          <button
            type="button"
            onClick={clearPhotoCache}
            className="text-cyan-400 hover:underline"
          >
            {t('reloadPhotos')}
          </button>
        </div>
      </div>
    </aside>
  );
}
