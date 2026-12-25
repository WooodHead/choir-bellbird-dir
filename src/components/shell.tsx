import type { ReactNode } from "react";
import { BRAND_MONOGRAM, BRAND_NAME } from "../lib/constants";
import type { Messages } from "../lib/i18n/en";
import { LOCALE_DESCRIPTORS, localizePath, SUPPORTED_LOCALES, type SiteLocale } from "../lib/i18n-prefix-seo";

interface SiteShellProps {
  locale: SiteLocale;
  barePath: string;
  searchStr?: string;
  m: Messages;
  children: ReactNode;
}

export function SiteShell({ locale, barePath, searchStr = "", m, children }: SiteShellProps) {
  const navItems = [
    { href: "/", label: m.navDirectory, active: barePath === "/" || barePath.startsWith("/tools/") },
    { href: "/compare", label: m.navCompare, active: barePath.startsWith("/compare") },
    { href: "/budget", label: m.navBudget, active: barePath.startsWith("/budget") },
    { href: "/guides", label: m.navGuides, active: barePath.startsWith("/guides") },
    { href: "/pricing", label: m.navPricing, active: barePath === "/pricing" },
  ];

  const onLocaleChange = (nextLocale: string) => {
    const loc = nextLocale as SiteLocale;
    const isGuide = barePath === "/guides" || barePath.startsWith("/guides/");
    const targetPath = isGuide && loc !== "en" && loc !== "zh" && loc !== "zh-tw" ? "/" : barePath;
    window.location.href = localizePath(targetPath, loc) + (searchStr || "");
  };

  return (
    <>
      <header className="cb-header">
        <div className="cb-header-inner">
          <a className="cb-brand" href={localizePath("/", locale)}>
            <span className="cb-monogram" aria-hidden="true">{BRAND_MONOGRAM}</span>
            <span className="cb-brand-text">{BRAND_NAME}</span>
          </a>

          <nav className="cb-nav" aria-label="Primary">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={localizePath(n.href === "/guides" && locale !== "en" && locale !== "zh" && locale !== "zh-tw" ? "/guides" : n.href, n.href === "/guides" && locale !== "en" && locale !== "zh" && locale !== "zh-tw" ? "en" : locale)}
                aria-current={n.active ? "page" : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="cb-header-actions">
            <select
              className="cb-lang-select"
              aria-label={m.langLabel}
              value={locale}
              onChange={(e) => onLocaleChange(e.target.value)}
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc} value={loc}>{LOCALE_DESCRIPTORS[loc].nativeLabel}</option>
              ))}
            </select>
            <a className="cb-btn cb-btn-outline cb-btn-sm" href={localizePath("/account", locale)}>{m.navAccount}</a>
          </div>
        </div>
      </header>

      {children}

      <footer className="cb-footer">
        <div className="cb-footer-inner">
          <div>
            <a className="cb-brand" href={localizePath("/", locale)} style={{ marginBottom: 10 }}>
              <span className="cb-monogram" aria-hidden="true">{BRAND_MONOGRAM}</span>
              <span className="cb-brand-text">{BRAND_NAME}</span>
            </a>
            <p className="cb-note-muted" style={{ maxWidth: 420 }}>{m.footerNotice}</p>
          </div>

          <div>
            <h4>{m.footerGroupExplore}</h4>
            <ul>
              <li><a href={localizePath("/", locale)}>{m.navDirectory}</a></li>
              <li><a href={localizePath("/compare", locale)}>{m.navCompare}</a></li>
              <li><a href={localizePath("/budget", locale)}>{m.navBudget}</a></li>
              <li><a href={localizePath("/export", locale)}>{m.navExport}</a></li>
            </ul>
          </div>

          <div>
            <h4>{m.footerGroupResources}</h4>
            <ul>
              <li><a href={localizePath("/guides", locale === "zh" || locale === "zh-tw" ? locale : "en")}>{m.navGuides}</a></li>
              <li><a href={localizePath("/pricing", locale)}>{m.navPricing}</a></li>
              <li><a href={localizePath("/submit", locale)}>{m.navSubmit}</a></li>
              <li><a href={localizePath("/account", locale)}>{m.navAccount}</a></li>
            </ul>
          </div>

          <div>
            <h4>{m.footerGroupCompany}</h4>
            <ul>
              <li><a href={localizePath("/privacy", locale)}>{m.footerPrivacy}</a></li>
              <li><a href={localizePath("/terms", locale)}>{m.footerTerms}</a></li>
              <li><a href={localizePath("/refund", locale)}>{m.footerRefund}</a></li>
              <li><a href={localizePath("/media-credits", locale)}>{m.footerMediaCredits}</a></li>
            </ul>
          </div>
        </div>
        <div className="cb-footer-bottom">
          <span>{m.footerCopyright}</span>
          <a href="https://windseed.app" rel="noopener">windseed.app</a>
        </div>
      </footer>
    </>
  );
}
