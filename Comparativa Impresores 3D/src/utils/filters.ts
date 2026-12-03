import type { FilterState, Locale, Printer, SortOption } from '../types/printer';

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  maxPrice: 1000,
  useCombo: false,
  minXY: 120,
  minZ: 120,
  minTemp: 250,
  kin: 'all',
  enc: 'all',
  mm: 'all',
  fw: 'all',
  build: 'all',
  materials: [],
  sort: 'price-asc',
};

export function getEffectivePrice(printer: Printer, useCombo: boolean): number {
  return useCombo && printer.comboPrice !== null ? printer.comboPrice : printer.price;
}

export function filterPrinters(
  printers: Printer[],
  filters: FilterState,
  lang: Locale,
): Printer[] {
  const q = filters.search.trim().toLowerCase();

  return printers.filter((p) => {
    if (getEffectivePrice(p, filters.useCombo) > filters.maxPrice) return false;
    if (p.x < filters.minXY || p.y < filters.minXY || p.z < filters.minZ) return false;
    if (p.nozzleTemp < filters.minTemp) return false;
    if (filters.kin !== 'all' && p.kin !== filters.kin) return false;
    if (filters.enc === 'active' && p.enc !== 'active') return false;
    if (filters.enc === 'enclosed' && p.enc === 'open') return false;
    if (filters.enc === 'open' && p.enc !== 'open') return false;
    if (filters.mm !== 'all' && p.mm !== filters.mm) return false;
    if (filters.fw !== 'all' && p.fw !== filters.fw) return false;
    if (filters.build !== 'all' && p.build !== filters.build) return false;

    for (const m of filters.materials) {
      if (!p.materials.includes(m)) return false;
    }

    if (q) {
      const hay =
        `${p.name} ${p.brand} ${p.verdict[lang]} ${p.kin} ${p.materials.join(' ')} ${p.comboLabel ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });
}

export function sortPrinters(
  printers: Printer[],
  sort: SortOption,
  useCombo: boolean,
): Printer[] {
  const copy = [...printers];
  copy.sort((a, b) => {
    if (sort === 'price-asc') {
      return getEffectivePrice(a, useCombo) - getEffectivePrice(b, useCombo);
    }
    if (sort === 'price-desc') {
      return getEffectivePrice(b, useCombo) - getEffectivePrice(a, useCombo);
    }
    if (sort === 'vol-desc') {
      return b.x * b.y * b.z - a.x * a.y * a.z;
    }
    if (sort === 'temp-desc') {
      return b.nozzleTemp - a.nozzleTemp;
    }
    if (sort === 'speed-desc') {
      return b.speed - a.speed;
    }
    return 0;
  });
  return copy;
}
