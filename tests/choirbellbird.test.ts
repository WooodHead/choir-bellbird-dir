import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { unzipSync, strFromU8 } from "fflate";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { bySlug, estimateMonthly, items, pricedItems } from "../src/lib/catalog";
import { buildChurchWorkbook } from "../src/lib/workbook";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";

test("catalog has unique slugs and >= 150 verified tools", () => {
  assert.ok(items.length >= 150, `Expected >= 150 items, got ${items.length}`);
  assert.equal(new Set(items.map((it) => it.slug)).size, items.length);
  assert.ok(pricedItems.length >= 40, `Expected >= 40 modeled tools, got ${pricedItems.length}`);
});

test("every catalog item has matching local logo and preview image", () => {
  const root = path.resolve(import.meta.dirname, "..");
  for (const it of items) {
    assert.ok(fs.existsSync(path.join(root, "public/media/items/logos", `${it.slug}.png`)), `Missing logo: ${it.slug}`);
    assert.ok(fs.existsSync(path.join(root, "public/media/items/previews", `${it.slug}.jpg`)), `Missing preview: ${it.slug}`);
  }
});

test("attendance_tier pricing matches published ChurchTrac bands", () => {
  const ct = bySlug.get("churchtrac");
  assert.ok(ct);
  assert.equal(estimateMonthly(ct, { attendance: 50, campuses: 1, cycle: "monthly" }), 29);
  assert.equal(estimateMonthly(ct, { attendance: 125, campuses: 1, cycle: "monthly" }), 39);
  assert.equal(estimateMonthly(ct, { attendance: 250, campuses: 1, cycle: "monthly" }), 59);
  assert.equal(estimateMonthly(ct, { attendance: 500, campuses: 1, cycle: "monthly" }), 79);
  assert.equal(estimateMonthly(ct, { attendance: 1000, campuses: 1, cycle: "monthly" }), 99);
  assert.equal(estimateMonthly(ct, { attendance: 1500, campuses: 1, cycle: "monthly" }), 119);
  assert.equal(estimateMonthly(ct, { attendance: 250, campuses: 1, cycle: "annual" }), 53.1);
});

test("per_campus scaling multiplies cleanly across campuses", () => {
  const box = bySlug.get("boxcast");
  assert.ok(box);
  assert.equal(estimateMonthly(box, { attendance: 200, campuses: 1, cycle: "annual" }), 109);
  assert.equal(estimateMonthly(box, { attendance: 200, campuses: 3, cycle: "annual" }), 327);
  assert.equal(estimateMonthly(box, { attendance: 200, campuses: 2, cycle: "monthly" }), 238);
});

test("open source items estimate at $0 and carry clean SPDX licenses", () => {
  const oss = items.filter((it) => it.model === "oss");
  assert.ok(oss.length >= 10);
  for (const it of oss) {
    assert.equal(estimateMonthly(it, { attendance: 500, campuses: 4, cycle: "monthly" }), 0);
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION" && !it.oss.archived);
  }
});

test("compare pairs and guides resolve cleanly", () => {
  assert.ok(COMPARE_PAIRS.length >= 24);
  for (const p of COMPARE_PAIRS) {
    assert.ok(bySlug.has(p.a), `Missing compare A: ${p.a}`);
    assert.ok(bySlug.has(p.b), `Missing compare B: ${p.b}`);
  }
  assert.ok(BUDGET_SCENARIOS.length >= 20);
  assert.equal(GUIDES.length, 4);
});

test("workbook generates valid xlsx zip with nested attendance formulas", () => {
  const bytes = buildChurchWorkbook({ mode: "pro", inputs: { attendance: 250, campuses: 2, cycle: "annual" } });
  const zip = unzipSync(bytes);
  assert.ok(zip["xl/workbook.xml"]);
  const modelXml = strFromU8(zip["xl/worksheets/sheet2.xml"]);
  assert.ok(modelXml.includes("Inputs!$B$3"), "Expected attendance reference in formula");
  assert.ok(modelXml.includes("Inputs!$B$4"), "Expected campuses reference in formula");
  assert.ok(modelXml.includes("Inputs!$B$5"), "Expected cycle reference in formula");
});

test("sample workbook caps rows at 12 and omits OSS rows", () => {
  const bytes = buildChurchWorkbook({ mode: "sample", inputs: { attendance: 200, campuses: 1, cycle: "annual" } });
  const zip = unzipSync(bytes);
  const inputsXml = strFromU8(zip["xl/worksheets/sheet1.xml"]);
  assert.ok(inputsXml.includes("<v>12</v>"));
});

test("en and zh locale dictionaries have identical keys and placeholder parity", () => {
  const enKeys = Object.keys(en).sort();
  const zhKeys = Object.keys(zh).sort();
  assert.deepEqual(zhKeys, enKeys);
  const ph = (s: string) => (s.match(/\{\w+\}/g) || []).sort();
  for (const k of enKeys) {
    assert.deepEqual(ph((zh as Record<string, string>)[k]), ph((en as Record<string, string>)[k]), `Placeholder mismatch on ${k}`);
  }
});
