import type { Printer } from '../types/printer';

export function getCadSvgDataUri(p: Printer): string {
  const accent =
    p.enc === 'active'
      ? '#fb923c'
      : p.mm === 'toolchanger'
        ? '#c084fc'
        : p.kin === 'CoreXY'
          ? '#34d399'
          : '#38bdf8';
  const isEnclosed = p.enc !== 'open';
  const body =
    p.kin === 'CoreXY'
      ? `<rect x="64" y="26" width="112" height="106" rx="8" fill="${isEnclosed ? 'rgba(30,41,59,0.75)' : 'none'}" stroke="${accent}" stroke-width="2.5"/><rect x="74" y="38" width="92" height="72" rx="4" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.5"/><line x1="74" y1="58" x2="166" y2="58" stroke="${accent}" stroke-width="2"/><rect x="108" y="49" width="24" height="18" rx="3" fill="${accent}" opacity="0.9"/><rect x="84" y="96" width="72" height="6" rx="2" fill="#64748b"/>`
      : `<line x1="58" y1="126" x2="182" y2="126" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><line x1="74" y1="30" x2="74" y2="126" stroke="${accent}" stroke-width="3.5"/><line x1="166" y1="30" x2="166" y2="126" stroke="${accent}" stroke-width="3.5"/><line x1="70" y1="30" x2="170" y2="30" stroke="${accent}" stroke-width="3.5"/><line x1="74" y1="68" x2="166" y2="68" stroke="#94a3b8" stroke-width="2"/><rect x="108" y="58" width="24" height="18" rx="3" fill="${accent}"/><rect x="82" y="114" width="76" height="6" rx="2" fill="#94a3b8"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 155"><rect width="240" height="155" fill="#0c1220"/>${body}<text x="120" y="147" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10">${p.x}×${p.y}×${p.z} mm · ${p.kin.toUpperCase()}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
