import type { Locale, StudyCopy } from '../types/printer';

export const STUDY_COPY: Record<Locale, StudyCopy> = {
  es: {
    eyebrow: 'Análisis del Mercado Español y Europeo · Finales de 2026',
    title: 'Radiografía del Mercado FDM por Debajo de 1.000 €',
    intro:
      'A cierre de 2026, el segmento entusiasta sub-1.000 € ha roto tres barreras clave: las CoreXY cerradas con boquilla endurecida de 300–350 °C arrancan en <strong>309–359 €</strong>, los sistemas multicabezal y de doble boquilla han bajado de 700 € (<strong>Snapmaker U1</strong> a 699 € y <strong>Bambu Lab X2D</strong> a 589 €), y la cámara calefactada activa a 65 °C con secador multicolor ya es estándar por debajo de 800 €.',
    cards: [
      {
        c: 'text-emerald-400',
        t: '1. MMU de Purga vs. Multicabezal / Doble Boquilla',
        b: 'Los cambiadores de una boquilla (AMS 2 Pro, ACE 2 Pro, CFS, CANVAS, QIDI Box) integran secado activo a 55–65 °C, pero siguen perdiendo tiempo y purga en cada cambio. La <strong>Snapmaker U1</strong> (4 cabezales, cambio en 5 s, ~85 % menos purga) y la <strong>Bambu X2D</strong> (589 €, doble boquilla) transforman las piezas funcionales con soportes solubles o mezclas rígido + TPU.',
      },
      {
        c: 'text-orange-400',
        t: '2. Realidad de la Cámara Calefactada (ABS / ASA / PA-CF)',
        b: 'Las cabinas pasivas (P1S, P2S, K1C, Centauri Carbon 2) rondan 40–48 °C con el calor de la cama: válidas para ABS mediano, pero limitadas en piezas grandes de Nylon/PC. La verdadera <strong>calefacción activa (55–65 °C)</strong> está sub-800 € en <strong>QIDI Q1 Pro</strong>, <strong>QIDI Q2</strong>, <strong>Anycubic Kobra S1 Max</strong> y <strong>Prusa CORE One+ Gen 2</strong>.',
      },
      {
        c: 'text-cyan-400',
        t: '3. Klipper Abierto y Reparabilidad vs. Ecosistemas Cerrados',
        b: 'Bambu Lab lidera en experiencia llave en mano, pero cierra firmware y nube. Quienes buscan Klipper puro, SSH/Mainsail y hardware reparable tienen hoy <strong>Sovol SV08</strong> (Voron 2.4), <strong>Sovol Zero</strong> (Voron V0.2), <strong>Formbot V0.2 Kit</strong>, <strong>QIDI Q2</strong> o <strong>Prusa CORE One+ Gen 2</strong> (chasis de acero y CAD abierto).',
      },
      {
        c: 'text-amber-400',
        t: '4. Comprar en España vs. Oficial UE (+ Tramo 1.049 €)',
        b: 'Los distribuidores españoles (Impresoras3D.com, PcComponentes, 3DJake ES, Filament2Print) ofrecen <strong>garantía legal de 3 años en España</strong>, factura con IVA español y entrega en 24–48 h. Subiendo el filtro a 1.049 € aparecen <strong>Bambu H2S</strong>, <strong>QIDI Max4</strong> (390×390×340 mm) y <strong>Sovol SV08 Max</strong> (500³ mm).',
      },
    ],
  },
  ca: {
    eyebrow: 'Anàlisi del Mercat Espanyol i Europeu · Finals de 2026',
    title: 'Radiografia del Mercat FDM per Sota de 1.000 €',
    intro:
      'A finals de 2026, el segment entusiasta sub-1.000 € ha trencat tres barreres clau: les CoreXY tancades amb broquet endurit de 300–350 °C arrenquen a <strong>309–359 €</strong>, els sistemes multicapçal i de doble broquet han baixat dels 700 € (<strong>Snapmaker U1</strong> a 699 € i <strong>Bambu Lab X2D</strong> a 589 €), i la cambra calefactada activa a 65 °C amb assecador multicolor ja és habitual per sota dels 800 €.',
    cards: [
      {
        c: 'text-emerald-400',
        t: '1. MMU de Purga vs. Multicapçal / Doble Broquet',
        b: "Els canviadors d'un sol broquet (AMS 2 Pro, ACE 2 Pro, CFS, CANVAS, QIDI Box) integren assecat actiu a 55–65 °C, però continuen perdent temps i material en cada purga. La <strong>Snapmaker U1</strong> (4 capçals, canvi en 5 s, ~85 % menys residu) i la <strong>Bambu X2D</strong> (589 €, doble broquet) canvien les regles per a suports solubles i mescles rígid + TPU.",
      },
      {
        c: 'text-orange-400',
        t: '2. Realitat de la Cambra Calefactada (ABS / ASA / PA-CF)',
        b: "Les cabines passives (P1S, P2S, K1C, Centauri Carbon 2) assoleixen 40–48 °C amb l'escalfor del llit: útils per a ABS mitjà, però justes en peces grans de Niló o PC. La <strong>calefacció activa real (55–65 °C)</strong> ja és sota 800 € a <strong>QIDI Q1 Pro</strong>, <strong>QIDI Q2</strong>, <strong>Anycubic Kobra S1 Max</strong> i <strong>Prusa CORE One+ Gen 2</strong>.",
      },
      {
        c: 'text-cyan-400',
        t: '3. Klipper Obert i Reparabilitat vs. Ecosistemes Tancats',
        b: "Bambu Lab marca el ritme en facilitat d'ús, però limita el firmware. Per a Klipper pur, accés SSH/Mainsail i maquinari reparable destaquen la <strong>Sovol SV08</strong> (Voron 2.4), <strong>Sovol Zero</strong> (Voron V0.2), <strong>Formbot V0.2 Kit</strong>, <strong>QIDI Q2</strong> o la <strong>Prusa CORE One+ Gen 2</strong> (xassís d'acer i CAD obert).",
      },
      {
        c: 'text-amber-400',
        t: '4. Comprar a Espanya vs. Oficial UE (+ Tram 1.049 €)',
        b: 'Els distribuïdors locals (Impresoras3D.com, PcComponentes, 3DJake ES, Filament2Print) aporten <strong>garantia legal de 3 anys a Espanya</strong>, factura amb IVA desglossat i lliurament en 24–48 h. Si apuges el filtre a 1.049 €, desbloqueges la <strong>Bambu H2S</strong>, <strong>QIDI Max4</strong> (390×390×340 mm) i <strong>Sovol SV08 Max</strong> (500³ mm).',
      },
    ],
  },
  en: {
    eyebrow: 'Late-2026 Spain & EU Enthusiast Analysis',
    title: 'State of the Sub-€1,000 FDM Market (Dec 2026)',
    intro:
      'By late 2026, sub-€1,000 desktop FDM printing has crossed three thresholds: enclosed CoreXY printers with 300–350°C hardened hotends start at <strong>€309–€359</strong>, multi-toolhead & dual-nozzle hardware broke below €700 (<strong>Snapmaker U1</strong> at €699 and <strong>Bambu Lab X2D</strong> at €589), and 65°C active chamber heating with drying multicolor boxes is mainstream under €800.',
    cards: [
      {
        c: 'text-emerald-400',
        t: '1. Purge-Chute MMUs vs. Toolchangers & Dual-Nozzle',
        b: 'Single-nozzle changers (AMS 2 Pro, ACE 2 Pro, CFS, CANVAS, QIDI Box) now include 55–65°C drying, yet still waste time and grams per color swap. The <strong>Snapmaker U1</strong> (4 toolheads, 5s swap, ~85% less waste) and <strong>Bambu X2D</strong> (€589 dual-nozzle) transform multi-material functional prints (soluble supports or rigid + TPU).',
      },
      {
        c: 'text-orange-400',
        t: '2. Chamber Heat Reality Check (ABS / ASA / PA-CF)',
        b: 'Passive enclosures (P1S, P2S, K1C, Centauri Carbon 2) hold 40–48°C from bed heat—fine for medium ABS/ASA, risky for large nylon/PC. True <strong>active chamber heaters (55–65°C)</strong> sit under €800 on the <strong>QIDI Q1 Pro</strong>, <strong>QIDI Q2</strong>, <strong>Anycubic Kobra S1 Max</strong>, and <strong>Prusa CORE One+ Gen 2</strong>.',
      },
      {
        c: 'text-cyan-400',
        t: '3. Open Klipper & Right-to-Repair vs. Walled Gardens',
        b: 'Bambu Lab leads turn-key UX with eddy-current flow calibration, but locks down firmware/cloud. Enthusiasts wanting mainline Klipper, SSH/Mainsail, and serviceable parts should look at <strong>Sovol SV08</strong> (Voron 2.4), <strong>Sovol Zero</strong> (Voron V0.2), <strong>Formbot V0.2 Kit</strong>, <strong>QIDI Q2</strong>, or <strong>Prusa CORE One+ Gen 2</strong>.',
      },
      {
        c: 'text-amber-400',
        t: '4. Local Spain Retailers vs. Official EU (+ €1,049 Stretch)',
        b: "Buying from Spanish distributors (Impresoras3D.com, PcComponentes, 3DJake ES, Filament2Print) gives you <strong>Spain's 3-year statutory warranty</strong>, local VAT invoicing, and 24–48h delivery. Sliding the budget to €1,049 unlocks the <strong>Bambu H2S</strong>, <strong>QIDI Max4</strong> (390×390×340mm), and <strong>Sovol SV08 Max</strong> (500³mm).",
      },
    ],
  },
};
