import { BRAND_STORES, SPANISH_DISTRIBUTORS } from '../data/stores';
import { STUDY_COPY } from '../data/study';
import { useI18n } from '../i18n/I18nContext';

export function MarketStudy() {
  const { lang, t, loc } = useI18n();
  const study = STUDY_COPY[lang];

  return (
    <section className="space-y-5">
      <div className="bg-slate-925 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {study.eyebrow}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">{study.title}</h2>
            <p
              className="text-sm text-slate-300 mt-2 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: study.intro }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            {study.cards.map((card) => (
              <div
                key={card.t}
                className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-2"
              >
                <h3 className={`text-sm font-bold ${card.c}`}>{card.t}</h3>
                <p
                  className="text-xs text-slate-300 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: card.b }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                ES
              </span>
              <span>{t('esDirTitle')}</span>
            </h3>
            <span className="text-xs text-slate-400">{t('esDirSub')}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {SPANISH_DISTRIBUTORS.map((s) => (
              <div
                key={s.name}
                className="bg-slate-900/85 border border-amber-500/25 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{s.name}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {loc(s.tag)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {loc(s.highlights)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <a
                    href={s.printersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 font-semibold text-[11px]"
                  >
                    {t('dirCatalog')}
                  </a>
                  <a
                    href={s.materialsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-semibold text-[11px]"
                  >
                    {t('btnFilaments')}
                  </a>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-medium text-[11px]"
                  >
                    {t('dirWeb')}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-3 border-t border-slate-800">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              EU
            </span>
            <span>{t('euDirTitle')}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {BRAND_STORES.map((s) => (
              <div
                key={s.brand}
                className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">{s.brand}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {s.region}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">{loc(s.highlights)}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <a
                    href={s.printersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-semibold text-[11px]"
                  >
                    {t('dirPrintersCombos')}
                  </a>
                  <a
                    href={s.materialsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-semibold text-[11px]"
                  >
                    {t('btnFilaments')}
                  </a>
                  <a
                    href={s.sparesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-medium text-[11px]"
                  >
                    {t('dirSpares')}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
