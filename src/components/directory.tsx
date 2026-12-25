import { useEffect, useMemo, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  pricedItems,
  type BillingCycle,
  type CategoryId,
  type ChurchTool,
  type PricingModel,
} from "../lib/catalog";
import { DEFAULT_ATTENDANCE, DEFAULT_CAMPUSES, PRO_PRICE_USD, VERIFIED_DATE } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem {
  slug: string;
  name: string;
  website: string;
  githubUrl: string;
  description: string;
  stars: number;
  license: string;
}

const PAGE_SIZE = 24;

export function DirectoryView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [model, setModel] = useState<PricingModel | "all">("all");
  const [view, setView] = useState<"list" | "table">("list");
  const [page, setPage] = useState(1);

  const [attendance, setAttendance] = useState(DEFAULT_ATTENDANCE);
  const [campuses, setCampuses] = useState(DEFAULT_CAMPUSES);
  const [cycle, setCycle] = useState<BillingCycle>("annual");

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [presetLabel, setPresetLabel] = useState("");
  const [presetMsg, setPresetMsg] = useState("");
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const a = Number(sp.get("attendance"));
    const c = Number(sp.get("campuses"));
    const cy = sp.get("cycle");
    const q = sp.get("q");
    const ca = sp.get("cat") as CategoryId | null;
    if (Number.isFinite(a) && a >= 10 && a <= 50000) setAttendance(Math.round(a));
    if (Number.isFinite(c) && c >= 1 && c <= 50) setCampuses(Math.round(c));
    if (cy === "monthly" || cy === "annual") setCycle(cy);
    if (q) setQuery(q);
    if (ca && CATEGORIES.includes(ca)) setCat(ca);
  }, []);

  useEffect(() => {
    fetch("/api/discovery/items")
      .then((r) => r.json())
      .then((d: unknown) => {
        const obj = d as { ok?: boolean; items?: DiscoveredItem[] };
        if (obj.ok && Array.isArray(obj.items)) setDiscovered(obj.items.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ attendance, campuses, cycle }), [attendance, campuses, cycle]);
  const band = useMemo(() => middleRange(inputs), [inputs]);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (model !== "all" && it.model !== model) return false;
      if (q) {
        const hay = `${it.name} ${it.desc} ${it.cat} ${it.rate?.note || ""} ${it.oss?.repo || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, cat, model]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 3 ? [...prev.slice(1), slug] : [...prev, slug],
    );
  };

  const savePreset = async () => {
    const label = presetLabel.trim() || `${attendance} weekly · ${campuses} campus`;
    setPresetMsg("");
    try {
      const resp = await fetch("/api/presets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label, attendance, campuses, cycle }),
      });
      if (resp.status === 401) {
        setPresetMsg(m.calcPresetAuth);
        return;
      }
      if (!resp.ok) {
        setPresetMsg(m.submitErr);
        return;
      }
      setPresetLabel("");
      setPresetMsg(m.calcPresetSaved);
    } catch {
      setPresetMsg(m.calcPresetAuth);
    }
  };

  const guideLocale: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";

  const priceDisplay = (it: ChurchTool) => {
    const est = estimateMonthly(it, inputs);
    if (it.model === "oss") return { text: "$0", free: true, sub: it.oss?.license || "OSS" };
    if (est === null) return { text: m.modelQuote, free: false, sub: m.unitQuote };
    return { text: formatMoney(est), free: est === 0, sub: `${m.estPerMonth} · ${unitLabel(it.rate, it.model, m)}` };
  };

  return (
    <main className="cb-main">
      <div className="cb-workbench">
        <div className="cb-workbench-main">
          <section className="cb-hero">
            <span className="cb-eyebrow">{fmt(m.heroEyebrow, { date: VERIFIED_DATE, count: items.length })}</span>
            <h1>{m.heroTitle}</h1>
            <p className="cb-hero-sub">{m.heroSub}</p>

            <div className="cb-stat-strip">
              <div className="cb-stat">
                <span className="cb-stat-val">{items.length}</span>
                <span className="cb-stat-lbl">{m.statTotal}</span>
              </div>
              <div className="cb-stat">
                <span className="cb-stat-val">{pricedItems.length}</span>
                <span className="cb-stat-lbl">{m.statModeled}</span>
              </div>
              <div className="cb-stat">
                <span className="cb-stat-val">{ossCount}</span>
                <span className="cb-stat-lbl">{m.statOss}</span>
              </div>
              <div className="cb-stat">
                <span className="cb-stat-val">{formatMoney(band.low)}–{formatMoney(band.high)}</span>
                <span className="cb-stat-lbl">{m.statBand}</span>
              </div>
            </div>
          </section>

          <div className="cb-toolbar">
            <div className="cb-toolbar-row">
              <div className="cb-search-wrap">
                <input
                  type="search"
                  className="cb-search-input"
                  value={query}
                  placeholder={m.searchPlaceholder}
                  aria-label={m.searchPlaceholder}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                />
              </div>
              <select
                className="cb-select"
                aria-label={m.filterAll}
                value={model}
                onChange={(e) => { setModel(e.target.value as PricingModel | "all"); setPage(1); }}
              >
                <option value="all">{m.filterAll}</option>
                <option value="commercial">{m.filterCommercial}</option>
                <option value="freemium">{m.filterFreemium}</option>
                <option value="oss">{m.filterOss}</option>
                <option value="quote">{m.filterQuote}</option>
              </select>
              <div className="cb-view-toggle" role="group" aria-label="Layout view">
                <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{m.viewList}</button>
                <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>{m.viewTable}</button>
              </div>
              <a className="cb-btn cb-btn-outline cb-btn-sm cb-mobile-est-link" href="#estimator">{m.calcTitle}</a>
            </div>

            <div className="cb-chips" role="group" aria-label={m.colCategory}>
              <button type="button" className="cb-chip" aria-pressed={cat === "all"} onClick={() => { setCat("all"); setPage(1); }}>
                {m.catAll}
              </button>
              {CATEGORIES.map((cid) => (
                <button
                  key={cid}
                  type="button"
                  className="cb-chip"
                  aria-pressed={cat === cid}
                  onClick={() => { setCat(cid); setPage(1); }}
                >
                  {catLabel(cid, m)}
                </button>
              ))}
            </div>
          </div>

          <div className="cb-results-meta">
            <span>{fmt(m.resultsCount, { count: filtered.length })}</span>
            {(query || cat !== "all" || model !== "all") && (
              <button type="button" className="cb-btn cb-btn-ghost cb-btn-sm" onClick={() => { setQuery(""); setCat("all"); setModel("all"); setPage(1); }}>
                {m.resetFilters}
              </button>
            )}
          </div>

          {pageItems.length === 0 ? (
            <div className="cb-panel" style={{ textAlign: "center" }}>
              <p style={{ margin: 0, color: "var(--cb-ink-muted)" }}>{m.emptyResults}</p>
            </div>
          ) : view === "list" ? (
            <div className="cb-list">
              {pageItems.map((it) => {
                const pd = priceDisplay(it);
                const selected = compareSlugs.includes(it.slug);
                return (
                  <article key={it.slug} className="cb-row-card">
                    <a className="cb-row-thumb" href={localizePath(`/tools/${it.slug}`, locale)}>
                      <img src={previewPath(it.slug)} alt={`${it.name} preview`} loading="lazy" width={224} height={140} />
                    </a>
                    <div className="cb-row-body">
                      <div className="cb-row-title-line">
                        <img className="cb-item-logo" src={logoPath(it.slug)} alt="" loading="lazy" width={24} height={24} />
                        <a className="cb-item-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                        <span className="cb-pill">{catLabel(it.cat, m)}</span>
                        {it.rate?.freeTier && <span className="cb-pill cb-pill-sage">{m.freeTierBadge}</span>}
                        {it.model === "oss" && <span className="cb-pill cb-pill-sage">{m.modelOss}</span>}
                      </div>
                      <p className="cb-row-desc">{it.rate?.note || it.desc}</p>
                      <div className="cb-row-meta">
                        <span>{modelLabel(it.model, m)}</span>
                        <span>{unitLabel(it.rate, it.model, m)}</span>
                        {it.oss && <span className="cb-mono">{fmt(m.ossStars, { stars: it.oss.stars.toLocaleString("en-US") })}</span>}
                      </div>
                    </div>
                    <div className="cb-row-price-col">
                      <div>
                        <div className={`cb-price-figure${pd.free ? " is-free" : ""}`}>{pd.text}</div>
                        <div className="cb-price-unit">{pd.sub}</div>
                      </div>
                      <div className="cb-row-actions">
                        <button
                          type="button"
                          className={`cb-btn cb-btn-sm ${selected ? "cb-btn-plum" : "cb-btn-outline"}`}
                          onClick={() => toggleCompare(it.slug)}
                        >
                          {selected ? m.comparedBtn : m.compareBtn}
                        </button>
                        <a className="cb-btn cb-btn-ghost cb-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details}</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="cb-table-wrap">
              <table className="cb-table">
                <thead>
                  <tr>
                    <th>{m.colPlatform}</th>
                    <th>{m.colCategory}</th>
                    <th>{m.colBilling}</th>
                    <th>{m.colEstimate}</th>
                    <th>{m.colAction}</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map((it) => {
                    const pd = priceDisplay(it);
                    const selected = compareSlugs.includes(it.slug);
                    return (
                      <tr key={it.slug}>
                        <td>
                          <a className="cb-table-name" href={localizePath(`/tools/${it.slug}`, locale)}>
                            <img className="cb-item-logo" src={logoPath(it.slug)} alt="" loading="lazy" width={22} height={22} />
                            <span>{it.name}</span>
                          </a>
                        </td>
                        <td>{catLabel(it.cat, m)}</td>
                        <td>{unitLabel(it.rate, it.model, m)}</td>
                        <td className="cb-mono" style={{ fontWeight: 700, color: pd.free ? "var(--cb-sage)" : "var(--cb-plum)" }}>{pd.text}</td>
                        <td>
                          <button type="button" className={`cb-btn cb-btn-sm ${selected ? "cb-btn-plum" : "cb-btn-outline"}`} onClick={() => toggleCompare(it.slug)}>
                            {selected ? m.comparedBtn : m.compareBtn}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="cb-pagination">
              <button type="button" className="cb-btn cb-btn-outline cb-btn-sm" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>←</button>
              <span className="cb-mono" style={{ fontSize: 13 }}>{safePage} / {totalPages}</span>
              <button type="button" className="cb-btn cb-btn-outline cb-btn-sm" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>→</button>
            </div>
          )}
        </div>

        {/* Sticky Right 320px Congregation Cost Estimator */}
        <aside id="estimator" className="cb-rail">
          <div className="cb-calc-card">
            <h2>{m.calcTitle}</h2>
            <p className="cb-calc-sub">{m.calcSub}</p>

            <div className="cb-field">
              <div className="cb-field-top">
                <label htmlFor="cb-att">{m.calcAttendance}</label>
                <span className="cb-mono">{attendance.toLocaleString("en-US")}</span>
              </div>
              <input
                id="cb-att"
                className="cb-range"
                type="range"
                min={25}
                max={2500}
                step={25}
                value={Math.min(2500, attendance)}
                onChange={(e) => setAttendance(Number(e.target.value))}
              />
              <input
                type="number"
                min={10}
                max={50000}
                className="cb-input cb-mono"
                aria-label={m.calcAttendance}
                value={attendance}
                onChange={(e) => setAttendance(Math.max(10, Math.min(50000, Number(e.target.value) || 10)))}
              />
            </div>

            <div className="cb-field">
              <div className="cb-field-top">
                <label htmlFor="cb-camp">{m.calcCampuses}</label>
                <span className="cb-mono">{campuses}</span>
              </div>
              <input
                id="cb-camp"
                className="cb-range"
                type="range"
                min={1}
                max={12}
                step={1}
                value={Math.min(12, campuses)}
                onChange={(e) => setCampuses(Number(e.target.value))}
              />
            </div>

            <div className="cb-field">
              <div className="cb-field-top"><span>{m.calcCycle}</span></div>
              <div className="cb-cycle-switch" role="group" aria-label={m.calcCycle}>
                <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
              </div>
            </div>

            <div className="cb-calc-summary">
              <div className="cb-calc-summary-lbl">{fmt(m.calcRangeLabel, { count: band.sampleCount })}</div>
              <div className="cb-calc-summary-val">{formatMoney(band.low)} – {formatMoney(band.high)} {m.estPerMonth}</div>
            </div>

            <div className="cb-calc-ctas">
              <a
                className="cb-btn cb-btn-outline"
                href={`/api/export/workbook?mode=sample&attendance=${attendance}&campuses=${campuses}&cycle=${cycle}`}
              >
                {m.calcSampleBtn}
              </a>
              <a className="cb-btn cb-btn-plum" href={localizePath("/export", locale)}>
                {fmt(m.calcProBtn, { price: `$${PRO_PRICE_USD}` })}
              </a>
            </div>

            <div className="cb-preset-row">
              <input
                type="text"
                className="cb-input"
                placeholder={m.calcPresetPlaceholder}
                aria-label={m.calcPresetPlaceholder}
                value={presetLabel}
                onChange={(e) => setPresetLabel(e.target.value)}
              />
              <button type="button" className="cb-btn cb-btn-outline cb-btn-sm" onClick={savePreset}>{m.calcSavePreset}</button>
            </div>
            {presetMsg && <p className="cb-note-muted" style={{ color: "var(--cb-plum)" }}>{presetMsg}</p>}
            <p className="cb-note-muted">{m.calcDisclaimer}</p>
          </div>
        </aside>
      </div>

      {/* Live OSS Discovery */}
      {discovered.length > 0 && (
        <section className="cb-band">
          <div className="cb-section-head">
            <div>
              <h2>{m.discoveryTitle}</h2>
              <p>{m.discoverySub}</p>
            </div>
          </div>
          <div className="cb-grid-3">
            {discovered.map((r) => (
              <a key={r.slug} className="cb-card" href={r.githubUrl} target="_blank" rel="noopener noreferrer">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <span className="cb-pill cb-pill-sage">{r.license}</span>
                  <span className="cb-mono" style={{ fontSize: 12.5, color: "var(--cb-ink-muted)" }}>{r.stars.toLocaleString("en-US")} ★</span>
                </div>
                <h3>{r.name}</h3>
                <p>{r.description}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Featured Comparisons */}
      <section className="cb-band">
        <div className="cb-section-head">
          <div>
            <h2>{m.featuredCompareTitle}</h2>
            <p>{m.featuredCompareSub}</p>
          </div>
          <a className="cb-btn cb-btn-outline cb-btn-sm" href={localizePath("/compare", locale)}>{m.viewAll}</a>
        </div>
        <div className="cb-grid-3">
          {COMPARE_PAIRS.slice(0, 6).map((p) => (
            <a key={p.slug} className="cb-card" href={localizePath(`/compare/${p.slug}`, locale)}>
              <h3>{p.title}</h3>
              <p>{p.focus}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Budget Scenarios */}
      <section className="cb-band">
        <div className="cb-section-head">
          <div>
            <h2>{m.featuredBudgetTitle}</h2>
            <p>{m.featuredBudgetSub}</p>
          </div>
          <a className="cb-btn cb-btn-outline cb-btn-sm" href={localizePath("/budget", locale)}>{m.viewAll}</a>
        </div>
        <div className="cb-grid-3">
          {BUDGET_SCENARIOS.slice(0, 6).map((s) => (
            <a key={s.slug} className="cb-card" href={localizePath(`/budget/${s.slug}`, locale)}>
              <span className="cb-pill cb-pill-plum" style={{ alignSelf: "flex-start" }}>{s.attendance} · {s.campuses}C · {s.cycle}</span>
              <h3>{s.title}</h3>
              <p>{s.persona}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Bilingual Procurement Guides */}
      <section className="cb-band">
        <div className="cb-section-head">
          <div>
            <h2>{m.featuredGuidesTitle}</h2>
            <p>{m.featuredGuidesSub}</p>
          </div>
          <a className="cb-btn cb-btn-outline cb-btn-sm" href={localizePath("/guides", guideLocale)}>{m.viewAll}</a>
        </div>
        <div className="cb-grid-2">
          {GUIDES.map((g) => (
            <a key={g.slug} className="cb-card" href={localizePath(`/guides/${g.slug}`, guideLocale)}>
              <h3>{g.title}</h3>
              <p>{g.summary}</p>
            </a>
          ))}
        </div>
      </section>

      {compareSlugs.length > 0 && (
        <div className="cb-compare-tray" role="status">
          <span>{fmt(m.compareTray, { count: compareSlugs.length })}</span>
          {compareSlugs.length >= 2 && (
            <a className="cb-btn cb-btn-plum cb-btn-sm" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
              {m.openCompare}
            </a>
          )}
          <button type="button" className="cb-btn cb-btn-outline cb-btn-sm" onClick={() => setCompareSlugs([])}>{m.clearCompare}</button>
        </div>
      )}
    </main>
  );
}
