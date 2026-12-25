import rawCatalog from "../data/catalog.json";

export type CategoryId = "chms" | "giving-finance" | "worship-media" | "checkin-comms" | "oss-ministry";
export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface AttendanceTier {
  maxAttendance: number;
  annualMonthly: number;
  monthlyRate: number;
}

export interface RateCard {
  unit: "attendance_tier" | "per_campus" | "base_plus_campus" | "per_user" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  extraCampusAnnual?: number;
  extraCampusMonthly?: number;
  tiers?: AttendanceTier[];
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
  archived?: boolean;
}

export interface ChurchTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  attendance: number;
  campuses: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = ["chms", "giving-finance", "worship-media", "checkin-comms", "oss-ministry"];
const catalogData = rawCatalog as { verifiedDate: string; items: ChurchTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: ChurchTool[] = catalogData.items;
export const pricedItems: ChurchTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, ChurchTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: ChurchTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const att = Math.max(1, Math.round(input.attendance || 1));
  const campuses = Math.max(1, Math.round(input.campuses || 1));
  if (r.unit === "attendance_tier" && r.tiers && r.tiers.length > 0) {
    const matched = r.tiers.find((t) => att <= t.maxAttendance) || r.tiers[r.tiers.length - 1];
    const val = input.cycle === "annual" ? matched.annualMonthly : matched.monthlyRate;
    return Math.round(val * 100) / 100;
  }
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_campus") {
    return Math.round(base * campuses * 100) / 100;
  }
  if (r.unit === "base_plus_campus") {
    const extra = input.cycle === "annual" ? (r.extraCampusAnnual ?? r.extraCampusMonthly ?? 0) : (r.extraCampusMonthly ?? r.extraCampusAnnual ?? 0);
    return Math.round((base + Math.max(0, campuses - 1) * extra) * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items.map((it) => estimateMonthly(it, input)).filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  return { low: vals[Math.floor(vals.length * 0.2)], high: vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))], sampleCount: vals.length };
}

export function logoPath(slug: string): string { return `/media/items/logos/${slug}.png`; }
export function previewPath(slug: string): string { return `/media/items/previews/${slug}.jpg`; }
