import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, items, pricedItems } from "../lib/catalog";
import { DEFAULT_ATTENDANCE, DEFAULT_CAMPUSES, FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_ORIGIN, PRODUCT_ID, WINDSEED_ORIGIN } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel } from "../lib/labels";

interface AccountOverview {
  loggedIn: boolean;
  email?: string | null;
  active?: boolean;
}
interface PresetItem { id: string; label: string; attendance: number; campuses: number; cycle: string; createdAt: string; }

async function startCheckout(planSlug: "pro" | "featured", setErr: (msg: string) => void) {
  setErr("");
  try {
    const resp = await fetch(`${WINDSEED_ORIGIN}/api/account/guest-checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: PRODUCT_ID, planSlug }),
    });
    const data = (await resp.json().catch(() => ({}))) as { checkoutUrl?: string; url?: string };
    const dest = data.checkoutUrl || data.url;
    if (resp.ok && dest) window.location.href = dest;
    else setErr("Unable to open checkout. Please try again from your account page.");
  } catch {
    setErr("Network error starting checkout.");
  }
}

export function PricingView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [err, setErr] = useState("");
  return (
    <main className="cb-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 38px)", marginBottom: 8 }}>{m.pricingTitle}</h1>
      <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 28px" }}>{m.pricingSub}</p>
      {err && <div className="cb-disclaimer-bar">{err}</div>}
      <div className="cb-grid-3">
        <div className="cb-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="cb-pill cb-pill-sage" style={{ alignSelf: "flex-start" }}>$0</span>
          <h2 style={{ fontSize: 21 }}>{m.pricingFreeTitle}</h2>
          <p style={{ margin: 0, color: "var(--cb-ink-muted)", flex: 1 }}>{fmt(m.pricingFreeDesc, { total: items.length })}</p>
          <a className="cb-btn cb-btn-outline" href={`/api/export/workbook?mode=sample&attendance=${DEFAULT_ATTENDANCE}&campuses=${DEFAULT_CAMPUSES}&cycle=annual`}>{m.pricingFreeCta}</a>
        </div>
        <div className="cb-panel" style={{ display: "flex", flexDirection: "column", gap: 12, borderColor: "var(--cb-plum)" }}>
          <span className="cb-pill cb-pill-plum" style={{ alignSelf: "flex-start" }}>${PRO_PRICE_USD} · {m.pricingOneTime}</span>
          <h2 style={{ fontSize: 21 }}>{m.pricingProTitle}</h2>
          <p style={{ margin: 0, color: "var(--cb-ink-muted)", flex: 1 }}>{fmt(m.pricingProDesc, { count: pricedItems.length })}</p>
          <button type="button" className="cb-btn cb-btn-plum" onClick={() => startCheckout("pro", setErr)}>{fmt(m.pricingProCta, { price: `$${PRO_PRICE_USD}` })}</button>
        </div>
        <div className="cb-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="cb-pill" style={{ alignSelf: "flex-start" }}>${FEATURED_PRICE_USD} · {m.pricingOneTime}</span>
          <h2 style={{ fontSize: 21 }}>{m.pricingFeatTitle}</h2>
          <p style={{ margin: 0, color: "var(--cb-ink-muted)", flex: 1 }}>{m.pricingFeatDesc}</p>
          <button type="button" className="cb-btn cb-btn-outline" onClick={() => startCheckout("featured", setErr)}>{fmt(m.pricingFeatCta, { price: `$${FEATURED_PRICE_USD}` })}</button>
        </div>
      </div>
      <p className="cb-note-muted" style={{ marginTop: 20 }}>
        <a href={localizePath("/submit", locale)} style={{ color: "var(--cb-plum)", textDecoration: "underline" }}>{m.submitTitle}</a>
      </p>
    </main>
  );
}

export function ExportView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [att, setAtt] = useState(DEFAULT_ATTENDANCE);
  const [camp, setCamp] = useState(DEFAULT_CAMPUSES);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");
  const [active, setActive] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("/api/account/me")
      .then((r) => r.json())
      .then((d: unknown) => setActive(Boolean((d as AccountOverview).active)))
      .catch(() => {});
  }, []);

  return (
    <main className="cb-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.exportTitle}</h1>
      <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 24px" }}>{m.exportSub}</p>
      {err && <div className="cb-disclaimer-bar">{err}</div>}
      <div className="cb-panel" style={{ marginBottom: 24 }}>
        <div className="cb-form-grid">
          <label className="cb-field">
            <span style={{ fontSize: 13, fontWeight: 600 }}>{m.calcAttendance}</span>
            <input type="number" className="cb-input cb-mono" min={10} max={50000} value={att} onChange={(e) => setAtt(Math.max(10, Math.min(50000, Number(e.target.value) || 10)))} />
          </label>
          <label className="cb-field">
            <span style={{ fontSize: 13, fontWeight: 600 }}>{m.calcCampuses}</span>
            <input type="number" className="cb-input cb-mono" min={1} max={50} value={camp} onChange={(e) => setCamp(Math.max(1, Math.min(50, Number(e.target.value) || 1)))} />
          </label>
        </div>
        <div className="cb-field" style={{ maxWidth: 260 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{m.calcCycle}</span>
          <div className="cb-cycle-switch">
            <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
            <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
          </div>
        </div>
      </div>

      <div className="cb-grid-2">
        <div className="cb-panel">
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>{m.exportSampleHeading}</h2>
          <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 14px" }}>{m.exportSampleBody}</p>
          <a className="cb-btn cb-btn-outline" href={`/api/export/workbook?mode=sample&attendance=${att}&campuses=${camp}&cycle=${cycle}`}>{m.calcSampleBtn}</a>
        </div>
        <div className="cb-panel" style={{ borderColor: "var(--cb-plum)" }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>{fmt(m.exportProHeading, { count: pricedItems.length })}</h2>
          <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 14px" }}>{m.exportProBody}</p>
          {active ? (
            <a className="cb-btn cb-btn-plum" href={`/api/export/workbook?mode=pro&attendance=${att}&campuses=${camp}&cycle=${cycle}`}>{m.exportDownloadPro}</a>
          ) : (
            <button type="button" className="cb-btn cb-btn-plum" onClick={() => startCheckout("pro", setErr)}>{fmt(m.exportUnlockPro, { price: `$${PRO_PRICE_USD}` })}</button>
          )}
        </div>
      </div>
      <p className="cb-note-muted" style={{ marginTop: 18 }}>
        <a href={localizePath("/pricing", locale)} style={{ color: "var(--cb-plum)", textDecoration: "underline" }}>{m.navPricing}</a>
      </p>
    </main>
  );
}

export function SubmitView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [form, setForm] = useState({ toolName: "", website: "https://", category: "chms", pricingModel: "commercial", startingPrice: "", contactEmail: "", summary: "", tier: "free" });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(null);
    try {
      const resp = await fetch("/api/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = (await resp.json()) as { ok?: boolean; id?: string };
      if (resp.ok && data.ok) setMsg({ ok: true, text: fmt(m.submitOk, { id: data.id || "ok" }) });
      else setMsg({ ok: false, text: m.submitErr });
    } catch {
      setMsg({ ok: false, text: m.submitErr });
    }
  };

  return (
    <main className="cb-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.submitTitle}</h1>
      <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 24px" }}>{m.submitSub}</p>
      <form className="cb-panel" onSubmit={onSubmit} style={{ maxWidth: 720 }}>
        <div className="cb-form-grid">
          <label className="cb-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitName}</span><input required className="cb-input" value={form.toolName} onChange={(e) => setForm({ ...form, toolName: e.target.value })} /></label>
          <label className="cb-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitUrl}</span><input required type="url" className="cb-input" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
          <label className="cb-field">
            <span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitCategory}</span>
            <select className="cb-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{catLabel(c, m)}</option>)}
            </select>
          </label>
          <label className="cb-field">
            <span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitModel}</span>
            <select className="cb-select" value={form.pricingModel} onChange={(e) => setForm({ ...form, pricingModel: e.target.value })}>
              <option value="commercial">{m.modelCommercial}</option>
              <option value="freemium">{m.modelFreemium}</option>
              <option value="oss">{m.modelOss}</option>
              <option value="quote">{m.modelQuote}</option>
            </select>
          </label>
          <label className="cb-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitPrice}</span><input className="cb-input" value={form.startingPrice} onChange={(e) => setForm({ ...form, startingPrice: e.target.value })} /></label>
          <label className="cb-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitEmail}</span><input required type="email" className="cb-input" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></label>
        </div>
        <label className="cb-field"><span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitSummary}</span><textarea required minLength={10} rows={3} className="cb-input" style={{ height: "auto", padding: 10 }} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></label>
        <label className="cb-field" style={{ maxWidth: 320 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{m.submitTier}</span>
          <select className="cb-select" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}>
            <option value="free">{m.submitTierFree}</option>
            <option value="featured">{fmt(m.submitTierFeatured, { price: `$${FEATURED_PRICE_USD}` })}</option>
          </select>
        </label>
        <button type="submit" className="cb-btn cb-btn-plum">{m.submitBtn}</button>
        {msg && <p style={{ marginTop: 12, color: msg.ok ? "var(--cb-sage)" : "var(--cb-warn)", fontWeight: 600 }}>{msg.text}</p>}
      </form>
      <p style={{ marginTop: 16 }}><a className="cb-btn cb-btn-ghost cb-btn-sm" href={localizePath("/", locale)}>← {m.backDirectory}</a></p>
    </main>
  );
}

export function AccountView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [ov, setOv] = useState<AccountOverview | null>(null);
  const [presets, setPresets] = useState<PresetItem[]>([]);

  useEffect(() => {
    fetch("/api/account/me").then((r) => r.json()).then((d: unknown) => setOv(d as AccountOverview)).catch(() => setOv({ loggedIn: false }));
    fetch("/api/presets").then((r) => r.json()).then((d: unknown) => {
      const obj = d as { presets?: PresetItem[] };
      if (Array.isArray(obj.presets)) setPresets(obj.presets);
    }).catch(() => {});
  }, []);

  const signOut = async () => {
    await fetch("/api/account/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    window.location.reload();
  };

  const signInUrl = `${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/account", locale)}`)}`;

  return (
    <main className="cb-main">
      <h1 style={{ fontSize: "clamp(28px, 3vw, 36px)", marginBottom: 8 }}>{m.accountTitle}</h1>
      <p style={{ color: "var(--cb-ink-muted)", margin: "0 0 24px" }}>{m.accountSub}</p>
      <div className="cb-panel" style={{ maxWidth: 680, marginBottom: 24 }}>
        {!ov || !ov.loggedIn ? (
          <>
            <p style={{ margin: "0 0 14px" }}>{m.accountSignedOut}</p>
            <a className="cb-btn cb-btn-plum" href={signInUrl}>{m.accountSignIn}</a>
          </>
        ) : (
          <>
            <p style={{ margin: "0 0 8px" }}><strong>{ov.email}</strong></p>
            <p style={{ margin: "0 0 14px", color: ov.active ? "var(--cb-sage)" : "var(--cb-ink-muted)" }}>{ov.active ? m.accountActive : m.accountInactive}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="cb-btn cb-btn-plum" href={localizePath("/export", locale)}>{m.navExport}</a>
              <button type="button" className="cb-btn cb-btn-outline" onClick={signOut}>{m.accountSignOut}</button>
            </div>
          </>
        )}
      </div>

      <h2 style={{ fontSize: 20, marginBottom: 12 }}>{m.accountPresets}</h2>
      {presets.length === 0 ? (
        <p style={{ color: "var(--cb-ink-muted)" }}>{m.accountNoPresets}</p>
      ) : (
        <div className="cb-grid-3">
          {presets.map((p) => (
            <a key={p.id} className="cb-card" href={localizePath(`/?attendance=${p.attendance}&campuses=${p.campuses}&cycle=${p.cycle}`, locale)}>
              <h3>{p.label}</h3>
              <p className="cb-mono">{p.attendance} · {p.campuses}C · {p.cycle}</p>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}

export function InfoPageView({ kind, locale, m }: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const map = {
    privacy: { title: m.footerPrivacy, body: "ChoirBellbird stores minimal operational logs, optional saved budget presets for signed-in users, and vendor submission records. Authentication and payment processing are handled securely by windseed.app and Dodo Payments. We do not sell user email addresses." },
    terms: { title: m.footerTerms, body: "ChoirBellbird publishes informational software pricing data compiled from public vendor pricing pages and GitHub repositories. Information does not constitute IRS or tax-deductible receipt legal advice, child-safety background-check compliance certification, CCLI or music-copyright licensing advice, or PCI-DSS payment compliance sign-off." },
    refund: { title: m.footerRefund, body: "One-time workbook purchases and featured placement orders are eligible for a refund request within 14 days if downloaded files are defective or a vendor listing cannot be reviewed. Contact support through windseed.app with your order receipt email." },
    "media-credits": { title: m.footerMediaCredits, body: "Product logos and homepage thumbnails are fetched directly from official vendor domains and active GitHub repositories strictly for informational directory identification. All trademarks remain the property of their respective owners." },
  };
  const doc = map[kind];
  return (
    <main className="cb-main">
      <div className="cb-panel cb-prose">
        <h1 style={{ fontSize: 30, marginBottom: 14 }}>{doc.title}</h1>
        <p>{doc.body}</p>
        <p style={{ marginTop: 20 }}><a className="cb-btn cb-btn-outline cb-btn-sm" href={localizePath("/", locale)}>{m.infoBack}</a></p>
      </div>
    </main>
  );
}
