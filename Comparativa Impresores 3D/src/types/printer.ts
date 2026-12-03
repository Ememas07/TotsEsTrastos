export type Locale = 'es' | 'ca' | 'en';

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type Kinematics = 'CoreXY' | 'Bedslinger';
export type EnclosureType = 'open' | 'enclosed' | 'active';
export type MultiMaterialType = 'single' | 'mmu' | 'toolchanger';
export type FirmwareType = 'open' | 'semi' | 'closed';
export type BuildType = 'ready' | 'kit';

export type MaterialName =
  | 'PLA'
  | 'PETG'
  | 'TPU'
  | 'ABS/ASA'
  | 'PA-CF/GF'
  | 'PC'
  | 'PPA/PPS';

export type SpanishStoreKey =
  | '3djake'
  | 'impresoras3d'
  | 'pccomponentes'
  | 'filament2print'
  | 'bricogeek';

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'vol-desc'
  | 'temp-desc'
  | 'speed-desc';

export type TabId = 'catalog' | 'map' | 'compare' | 'study';

export interface Printer {
  id: string;
  name: string;
  brand: string;
  price: number;
  comboPrice: number | null;
  comboLabel: string | null;
  x: number;
  y: number;
  z: number;
  kin: Kinematics;
  enc: EnclosureType;
  chamberTemp: number;
  nozzleTemp: number;
  bedTemp: number;
  speed: number;
  accel: number;
  mm: MultiMaterialType;
  fw: FirmwareType;
  build: BuildType;
  materials: MaterialName[];
  img: string | null;
  buyUrl: string;
  comboUrl: string;
  materialsUrl: string;
  esStores: SpanishStoreKey[];
  verdict: LocalizedText;
  pros: LocalizedList;
  cons: LocalizedList;
}

export interface FilterState {
  search: string;
  maxPrice: number;
  useCombo: boolean;
  minXY: number;
  minZ: number;
  minTemp: number;
  kin: 'all' | Kinematics;
  enc: 'all' | EnclosureType;
  mm: 'all' | MultiMaterialType;
  fw: 'all' | FirmwareType;
  build: 'all' | BuildType;
  materials: MaterialName[];
  sort: SortOption;
}

export interface StoreDirectoryItem {
  brand: string;
  region: string;
  printersUrl: string;
  materialsUrl: string;
  sparesUrl: string;
  highlights: LocalizedText;
}

export interface SpanishDistributor {
  name: string;
  tag: LocalizedText;
  url: string;
  printersUrl: string;
  materialsUrl: string;
  highlights: LocalizedText;
}

export interface LocalEsLink {
  label: string;
  short: string;
  url: string;
}

export interface StudyCard {
  c: string;
  t: string;
  b: string;
}

export interface StudyCopy {
  eyebrow: string;
  title: string;
  intro: string;
  cards: StudyCard[];
}
