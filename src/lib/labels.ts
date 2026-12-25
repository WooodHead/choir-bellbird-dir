import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function catLabel(cat: CategoryId, m: Messages): string {
  if (cat === "chms") return m.catChms;
  if (cat === "giving-finance") return m.catGiving;
  if (cat === "worship-media") return m.catWorship;
  if (cat === "checkin-comms") return m.catCheckin;
  return m.catOss;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.filterOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "attendance_tier") return m.unitAttendanceTier;
  if (rate.unit === "per_campus") return m.unitPerCampus;
  if (rate.unit === "base_plus_campus") return m.unitBasePlusCampus;
  if (rate.unit === "per_user") return m.unitPerUser;
  return m.unitFlatTier;
}
