import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  loader: async () => ({ m: await loadMessages("en") }),
  head: ({ loaderData }) => buildNoImageSeoHead({
    origin: PROD_ORIGIN,
    pathname: "/",
    locale: "en",
    title: loaderData?.m?.metaTitle || "ChoirBellbird · 2026 Church Management & Worship Software Pricing",
    description: loaderData?.m?.metaDesc || "Compare verified 2026 ChMS, online giving, worship projection, livestreaming, and child check-in pricing by weekly attendance and campuses.",
  }),
  component: () => {
    const { m } = Route.useLoaderData();
    return <SiteShell locale="en" barePath="/" m={m}><DirectoryView locale="en" m={m} /></SiteShell>;
  },
});
