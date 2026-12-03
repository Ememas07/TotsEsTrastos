import type {
  LocalEsLink,
  Printer,
  SpanishDistributor,
  SpanishStoreKey,
  StoreDirectoryItem,
} from '../types/printer';

export const SPANISH_DISTRIBUTORS: SpanishDistributor[] = [
  {
    name: 'Impresoras3D.com',
    tag: {
      es: 'Distribuidor ES · SAT Propio',
      ca: 'Distribuïdor ES · SAT Propi',
      en: 'Spain Specialist · Own SAT',
    },
    url: 'https://impresoras3d.com/',
    printersUrl: 'https://impresoras3d.com/collections/impresoras-3d',
    materialsUrl: 'https://impresoras3d.com/collections/filamentos',
    highlights: {
      es: 'Especialista español con stock oficial de Bambu Lab, Creality, Elegoo, Anycubic, QIDI y Flashforge, repuestos y servicio técnico propio.',
      ca: 'Especialista espanyol amb estoc oficial de Bambu Lab, Creality, Elegoo, Anycubic, QIDI i Flashforge, recanvis i servei tècnic propi.',
      en: 'Major Spanish 3D specialist stocking Bambu Lab, Creality, Elegoo, Anycubic, QIDI & Flashforge with in-house technical support.',
    },
  },
  {
    name: '3DJake España',
    tag: {
      es: 'Catálogo Total ES',
      ca: 'Catàleg Total ES',
      en: 'Full Multi-Brand ES',
    },
    url: 'https://www.3djake.es/',
    printersUrl: 'https://www.3djake.es/impresoras-3d-y-mas/impresoras-3d-fdm',
    materialsUrl: 'https://www.3djake.es/filamentos-impresion-3d',
    highlights: {
      es: 'El catálogo multimarca más amplio (Bambu, Prusa, QIDI, Sovol, Elegoo, Creality, Anycubic), boquillas E3D y cientos de filamentos técnicos.',
      ca: 'El catàleg multimarca més ampli (Bambu, Prusa, QIDI, Sovol, Elegoo, Creality, Anycubic), broquets E3D i centenars de filaments tècnics.',
      en: 'Broadest Spanish-localized catalog covering Bambu, Prusa, QIDI, Sovol, Elegoo, Creality, E3D nozzles & engineering filaments.',
    },
  },
  {
    name: 'PcComponentes',
    tag: {
      es: 'Murcia · Envío 24h',
      ca: 'Múrcia · Enviament 24h',
      en: 'Murcia · 24h Delivery',
    },
    url: 'https://www.pccomponentes.com/impresoras-3d',
    printersUrl: 'https://www.pccomponentes.com/impresoras-3d',
    materialsUrl: 'https://www.pccomponentes.com/filamentos-3d',
    highlights: {
      es: 'Referente tecnológico en España. Lleva Bambu Lab, Creality, Elegoo, Anycubic y Flashforge con entrega 24h y devoluciones sencillas.',
      ca: 'Referent tecnològic a Espanya. Ven Bambu Lab, Creality, Elegoo, Anycubic i Flashforge amb lliurament 24h i devolucions fàcils.',
      en: "Spain's leading tech retailer carrying Bambu Lab, Creality, Elegoo, Anycubic & Flashforge with fast 24h delivery and easy RMAs.",
    },
  },
  {
    name: 'Filament2Print',
    tag: {
      es: 'Galicia · Ingeniería',
      ca: 'Galícia · Enginyeria',
      en: 'Galicia · Engineering',
    },
    url: 'https://filament2print.com/es/',
    printersUrl: 'https://filament2print.com/es/3-impresoras-3d',
    materialsUrl: 'https://filament2print.com/es/2-filamentos',
    highlights: {
      es: 'Especialistas en impresión técnica e industrial: Prusa, Bambu Lab, secadores y polímeros avanzados (PA-CF, PPA, PPS, PC, PEEK).',
      ca: 'Especialistes en impressió tècnica i industrial: Prusa, Bambu Lab, assecadors i polímers avançats (PA-CF, PPA, PPS, PC, PEEK).',
      en: 'Technical/industrial specialists offering Prusa, Bambu Lab, filament dryers & advanced polymers (PA-CF, PPA, PPS, PC, PEEK).',
    },
  },
  {
    name: 'Bricogeek',
    tag: {
      es: 'Galicia · Maker / DIY',
      ca: 'Galícia · Maker / DIY',
      en: 'Galicia · Maker / DIY',
    },
    url: 'https://tienda.bricogeek.com/',
    printersUrl: 'https://tienda.bricogeek.com/impresoras-3d-c-43.html',
    materialsUrl: 'https://tienda.bricogeek.com/filamento-c-44.html',
    highlights: {
      es: 'Ideal para hardware libre: electrónica Klipper/BTT, sensores Eddy/inductivos, kits DIY, extrusores, correas GT2 y repuestos mecánicos.',
      ca: 'Ideal per a maquinari lliure: electrònica Klipper/BTT, sensors Eddy/inductius, kits DIY, extrusors, corretges GT2 i recanvis mecànics.',
      en: 'Go-to Spanish maker store for open hardware: Klipper/BTT boards, Eddy/inductive probes, DIY kits, extruders & motion spares.',
    },
  },
  {
    name: 'Smart Materials 3D',
    tag: {
      es: 'Fabricante en Jaén (ES)',
      ca: 'Fabricant a Jaén (ES)',
      en: 'Spanish Maker (Jaén)',
    },
    url: 'https://www.smartmaterials3d.com/',
    printersUrl: 'https://www.smartmaterials3d.com/filamentos-tecnicos',
    materialsUrl: 'https://www.smartmaterials3d.com/',
    highlights: {
      es: 'Fabricante español de la gama Smartfil: PLA, PETG, ABS, ASA, TPU, Nylon y compuestos con fibra de carbono fabricados en España.',
      ca: 'Fabricant espanyol de la gamma Smartfil: PLA, PETG, ABS, ASA, TPU, Niló i compostos amb fibra de carboni fets a Espanya.',
      en: 'Domestic Spanish filament manufacturer (Smartfil line): PLA, PETG, ABS, ASA, TPU, Nylon & carbon-fiber composites.',
    },
  },
  {
    name: '3DFils',
    tag: {
      es: 'Fabricante Español',
      ca: 'Fabricant Espanyol',
      en: 'Spanish Filament Maker',
    },
    url: 'https://3dfils.com/',
    printersUrl: 'https://3dfils.com/es/filamento-tecnico/',
    materialsUrl: 'https://3dfils.com/es/',
    highlights: {
      es: 'Fabricación nacional en España con precios muy competitivos en PLA, PETG, ABS y TPU para prototipado diario.',
      ca: 'Fabricació estatal amb preus molt competitius en PLA, PETG, ABS i TPU per a prototipatge diari.',
      en: 'Spain-manufactured PLA, PETG, ABS & TPU spools at highly competitive everyday prototyping prices.',
    },
  },
];

export const BRAND_STORES: StoreDirectoryItem[] = [
  {
    brand: 'Bambu Lab EU',
    region: 'EU (VAT incl.)',
    printersUrl: 'https://eu.store.bambulab.com/collections/3d-printer',
    materialsUrl: 'https://eu.store.bambulab.com/collections/bambu-lab-3d-printer-filament',
    sparesUrl: 'https://eu.store.bambulab.com/products/bambu-hotend-h2-p2s',
    highlights: {
      es: 'PLA/PETG desde ~8,50 €/kg · AMS 2 Pro RFID y hotends rápidos',
      ca: 'PLA/PETG des de ~8,50 €/kg · AMS 2 Pro RFID i hotends ràpids',
      en: 'Bulk PLA/PETG from ~€8.50/kg · AMS 2 Pro RFID & quick-swap hotends',
    },
  },
  {
    brand: 'Elegoo EU (ES)',
    region: 'EU -> Spain',
    printersUrl: 'https://eu.elegoo.com/en-es/collections/elegoo-centauri-series',
    materialsUrl: 'https://eu.elegoo.com/en-es/collections/neptune-series-fdm-printers',
    sparesUrl: 'https://eu.elegoo.com/en-es/products/spool-holder-for-centauri-carbon-2-combo',
    highlights: {
      es: 'Packs PLA RFID desde ~9 €/kg · Combos Centauri Carbon 2 CANVAS',
      ca: 'Packs PLA RFID des de ~9 €/kg · Combos Centauri Carbon 2 CANVAS',
      en: 'Bulk RFID PLA from ~€9/kg · Centauri Carbon 2 CANVAS combos',
    },
  },
  {
    brand: 'Creality EU',
    region: 'EU Warehouse',
    printersUrl: 'https://store.creality.com/eu/products/creality-k2-combo-3d-printer',
    materialsUrl: 'https://store.creality.com/eu/products/k1c-3d-printer',
    sparesUrl: 'https://store.creality.com/eu/products/k1-max-pei-build-plate',
    highlights: {
      es: 'Hyper PLA RFID · Combos CFS 16 colores · Secadoras SpacePi X4',
      ca: 'Hyper PLA RFID · Combos CFS 16 colors · Assecadores SpacePi X4',
      en: 'Hyper PLA RFID · 16-color CFS combos · SpacePi X4 dryers',
    },
  },
  {
    brand: 'Anycubic EU',
    region: 'EU Warehouse',
    printersUrl: 'https://eu.anycubic.com/collections',
    materialsUrl: 'https://eu.anycubic.com/pages/3d-printer-compare',
    sparesUrl: 'https://store.anycubic.com/products/kobra-3-upgrade-kit',
    highlights: {
      es: 'Combos ACE 2 Pro (secador 65 °C) · HS PETG, PA6-CF y PET-CF',
      ca: 'Combos ACE 2 Pro (assecador 65 °C) · HS PETG, PA6-CF i PET-CF',
      en: 'ACE 2 Pro 65°C drying combos · High-Speed PETG, PA6-CF & PET-CF',
    },
  },
  {
    brand: 'QIDI Tech EU',
    region: 'EU Warehouse',
    printersUrl: 'https://eu.qidi3d.com/products/qidi-q2',
    materialsUrl: 'https://eu.qidi3d.com/products/qidi-q2',
    sparesUrl: 'https://eu.qidi3d.com/products/qidi-box',
    highlights: {
      es: 'Filamentos técnicos: ABS-GF25, ASA-CF20, PAHT-GF, PPS-GF20 y QIDI Box',
      ca: 'Filaments tècnics: ABS-GF25, ASA-CF20, PAHT-GF, PPS-GF20 i QIDI Box',
      en: 'Engineering spools: ABS-GF25, ASA-CF20, PAHT-GF, PPS-GF20 & QIDI Box',
    },
  },
  {
    brand: 'Snapmaker EU',
    region: 'EU Warehouse',
    printersUrl: 'https://eu.snapmaker.com/products/snapmaker-u1-3d-printer',
    materialsUrl: 'https://eu.snapmaker.com/collections',
    sparesUrl: 'https://eu.snapmaker.com/products/snapmaker-u1-3d-printer',
    highlights: {
      es: 'U1 4-Cabezales + Cubierta · SnapSpeed RFID PLA, PLA-CF y TPU',
      ca: 'U1 4-Capçals + Coberta · SnapSpeed RFID PLA, PLA-CF i TPU',
      en: 'U1 4-Toolhead + Top Cover · SnapSpeed RFID PLA, PLA-CF & TPU',
    },
  },
  {
    brand: 'Prusa Research',
    region: 'Made in EU (CZ)',
    printersUrl: 'https://www.prusa3d.com/product/prusa-core-one/',
    materialsUrl: 'https://www.prusa3d.com/product/prusa-core-one-kit/',
    sparesUrl: 'https://www.prusa3d.com/product/prusa-core-one-to-prusa-core-one-gen-2/',
    highlights: {
      es: 'Prusament (±0,02 mm) · Boquillas Nextruder, MMU3 y kits de mejora',
      ca: 'Prusament (±0,02 mm) · Broquets Nextruder, MMU3 i kits de millora',
      en: 'Prusament (±0.02mm) · Nextruder nozzles, MMU3 & upgrade kits',
    },
  },
  {
    brand: 'Flashforge EU',
    region: 'EU Local Stock',
    printersUrl: 'https://eu.flashforge.com/products/ad5x-3d-printer',
    materialsUrl: 'https://eu.flashforge.com/en-eu/collections/filament',
    sparesUrl: 'https://eu.flashforge.com/en-eu/products/adventurer-5m-3d-printer',
    highlights: {
      es: 'Boquillas cambio rápido 3 s · HS PLA Multicolor, PLA-CF y PETG-CF',
      ca: 'Broquets canvi ràpid 3 s · HS PLA Multicolor, PLA-CF i PETG-CF',
      en: '3-second quick nozzles · HS Multicolor PLA, PLA-CF & PETG-CF',
    },
  },
  {
    brand: 'Sovol Official',
    region: 'EU Warehouse',
    printersUrl: 'https://www.sovol3d.com/products/sovol-sv08-3d-printer',
    materialsUrl: 'https://www.sovol3d.com/products/0-4mm-sv06-ace-hardened-steel-nozzle-kit',
    sparesUrl:
      'https://www.sovol3d.com/products/silicone-nozzle-brush-for-sv08-sovol-zero-sv06-ace-sv06p-ace',
    highlights: {
      es: 'Hardware Open Source tipo Voron · Boquillas SKD11 y cerramientos',
      ca: 'Maquinari Open Source tipus Voron · Broquets SKD11 i tancaments',
      en: 'Open-source Voron-derived hardware · Hardened SKD11 nozzles & enclosures',
    },
  },
];

interface EsStoreConfigItem {
  label: string;
  short: string;
  buildUrl: (query: string) => string;
}

export const ES_STORE_CONFIG: Record<SpanishStoreKey, EsStoreConfigItem> = {
  '3djake': {
    label: '3DJake ES',
    short: '3DJake',
    buildUrl: (q) => `https://www.3djake.es/busqueda?keyword=${encodeURIComponent(q)}`,
  },
  impresoras3d: {
    label: 'Impresoras3D.com',
    short: 'Impresoras3D',
    buildUrl: (q) => `https://impresoras3d.com/search?q=${encodeURIComponent(q)}`,
  },
  pccomponentes: {
    label: 'PcComponentes',
    short: 'PcComp',
    buildUrl: (q) => `https://www.pccomponentes.com/buscar/?query=${encodeURIComponent(q)}`,
  },
  filament2print: {
    label: 'Filament2Print ES',
    short: 'F2P',
    buildUrl: (q) =>
      `https://filament2print.com/es/buscar?controller=search&s=${encodeURIComponent(q)}`,
  },
  bricogeek: {
    label: 'Bricogeek ES',
    short: 'Bricogeek',
    buildUrl: (q) =>
      `https://tienda.bricogeek.com/buscar?controller=search&s=${encodeURIComponent(q)}`,
  },
};

export function getLocalEsLinks(printer: Printer): LocalEsLink[] {
  const q = printer.name
    .replace(/\s*\(.*?\)/g, '')
    .replace(/^Original\s+/i, '')
    .replace(/\s+Combo$/i, '')
    .trim();
  const storeKeys: SpanishStoreKey[] =
    printer.esStores.length > 0 ? printer.esStores : ['3djake', 'impresoras3d'];
  return storeKeys.map((k) => ({
    label: ES_STORE_CONFIG[k].label,
    short: ES_STORE_CONFIG[k].short,
    url: ES_STORE_CONFIG[k].buildUrl(q),
  }));
}
