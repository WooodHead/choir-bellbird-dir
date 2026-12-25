import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { MissingPage } from "../components/missing";
import { AccountView, ExportView, InfoPageView, PricingView, SubmitView } from "../components/pages";
import { SiteShell } from "../components/shell";
import { BudgetIndexView, BudgetScenarioView, CompareIndexView, ComparePairView, GuideArticleView, GuidesIndexView, ToolDetailView } from "../components/subpages";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug } from "../lib/catalog";
import { PROD_ORIGIN } from "../lib/constants";
import { loadGuideDoc, type GuideDoc } from "../lib/guides";
import { loadMessages } from "../lib/i18n";
import { BILINGUAL_ONLY_LOCALES, extractLocaleFromPathname, stripLocalePrefix, type SiteLocale } from "../lib/i18n-prefix-seo";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/$")({
  loader: async ({ location }) => {
    const norm = location.pathname.length > 1 && location.pathname.endsWith("/") ? location.pathname.slice(0, -1) : location.pathname;
    const locale: SiteLocale = extractLocaleFromPathname(norm);
    const bare = stripLocalePrefix(norm);
    const m = await loadMessages(locale);
    let guideDoc: GuideDoc | null = null;
    if (bare.startsWith("/guides/")) guideDoc = await loadGuideDoc(bare.slice("/guides/".length), locale);
    return { locale, bare, m, guideDoc, searchStr: location.searchStr || "" };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { locale, bare, m, guideDoc } = loaderData;
    const isGuideRoute = bare === "/guides" || bare.startsWith("/guides/");
    let title = m.metaTitle;
    let description = m.metaDesc;
    let ogType: "website" | "article" = "website";
    if (bare.startsWith("/tools/")) {
      const it = bySlug.get(bare.slice("/tools/".length));
      if (it) { title = `${it.name} Pricing & Details | ChoirBellbird`; description = it.rate?.note || it.desc; }
    } else if (bare === "/compare") { title = `${m.compareTitle} | ChoirBellbird`; description = m.compareSub; }
    else if (bare.startsWith("/compare/")) {
      const slug = bare.slice("/compare/".length);
      const p = COMPARE_PAIRS.find((x) => x.slug === slug);
      title = `${p ? p.title : slug.replace(/-vs-/g, " vs ")} | ChoirBellbird`;
      description = p?.focus || m.compareSub;
    } else if (bare === "/budget") { title = `${m.budgetTitle} | ChoirBellbird`; description = m.budgetSub; }
    else if (bare.startsWith("/budget/")) {
      const s = BUDGET_SCENARIOS.find((x) => x.slug === bare.slice("/budget/".length));
      if (s) { title = `${s.title} | ChoirBellbird`; description = s.persona; }
    } else if (bare === "/guides") { title = `${m.guidesTitle} | ChoirBellbird`; description = m.guidesSub; }
    else if (guideDoc) { title = `${guideDoc.title} | ChoirBellbird`; description = guideDoc.subtitle || m.guidesSub; ogType = "article"; }
    else if (bare === "/pricing") { title = `${m.pricingTitle} | ChoirBellbird`; description = m.pricingSub; }
    else if (bare === "/export") { title = `${m.exportTitle} | ChoirBellbird`; description = m.exportSub; }
    else if (bare === "/submit") { title = `${m.submitTitle} | ChoirBellbird`; description = m.submitSub; }
    else if (bare === "/account") { title = `${m.accountTitle} | ChoirBellbird`; description = m.accountSub; }
    return buildNoImageSeoHead({ origin: PROD_ORIGIN, pathname: bare, locale, title, description, ogType, enabledLocales: isGuideRoute ? BILINGUAL_ONLY_LOCALES : undefined });
  },
  component: () => {
    const { locale, bare, m, guideDoc, searchStr } = Route.useLoaderData();
    let body;
    if (bare === "/") body = <DirectoryView locale={locale} m={m} />;
    else if (bare.startsWith("/tools/")) { const slug = bare.slice("/tools/".length); body = bySlug.has(slug) ? <ToolDetailView slug={slug} locale={locale} m={m} /> : <MissingPage />; }
    else if (bare === "/compare") body = <CompareIndexView locale={locale} m={m} />;
    else if (bare.startsWith("/compare/")) body = <ComparePairView slug={bare.slice("/compare/".length)} locale={locale} m={m} />;
    else if (bare === "/budget") body = <BudgetIndexView locale={locale} m={m} />;
    else if (bare.startsWith("/budget/")) { const slug = bare.slice("/budget/".length); body = BUDGET_SCENARIOS.some((s) => s.slug === slug) ? <BudgetScenarioView slug={slug} locale={locale} m={m} /> : <MissingPage />; }
    else if (bare === "/guides") body = <GuidesIndexView locale={locale} m={m} />;
    else if (bare.startsWith("/guides/")) { const slug = bare.slice("/guides/".length); body = GUIDES.some((g) => g.slug === slug) && guideDoc ? <GuideArticleView doc={guideDoc} locale={locale} m={m} /> : <MissingPage />; }
    else if (bare === "/pricing") body = <PricingView locale={locale} m={m} />;
    else if (bare === "/export") body = <ExportView locale={locale} m={m} />;
    else if (bare === "/submit") body = <SubmitView locale={locale} m={m} />;
    else if (bare === "/account") body = <AccountView locale={locale} m={m} />;
    else if (bare === "/privacy" || bare === "/terms" || bare === "/refund" || bare === "/media-credits") body = <InfoPageView kind={bare.slice(1) as "privacy" | "terms" | "refund" | "media-credits"} locale={locale} m={m} />;
    else body = <MissingPage />;
    return <SiteShell locale={locale} barePath={bare} searchStr={searchStr} m={m}>{body}</SiteShell>;
  },
});
