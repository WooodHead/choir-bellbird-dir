const ORIGIN = process.env.CHECK_ORIGIN || "https://choirbellbird.windseed.app";
const mode = process.argv[2] || "verify";

const ROUTES = [
  "/", "/zh", "/zh-tw", "/ja", "/ko", "/de", "/fr", "/es", "/pt", "/it", "/nl", "/pl", "/ru", "/tr", "/vi", "/id",
  "/compare", "/compare/planning-center-vs-churchtrac", "/budget", "/budget/suburban-200-annual",
  "/guides", "/zh/guides", "/guides/chms-and-attendance-tier-pricing-2026", "/zh/guides/chms-and-attendance-tier-pricing-2026",
  "/pricing", "/export", "/submit", "/account", "/tools/churchtrac", "/tools/obs-studio-oss", "/privacy",
];

async function fetchWithRetry(url) {
  for (let i = 0; i < 3; i++) {
    const resp = await fetch(url, { redirect: "manual" });
    if (resp.status !== 522 && resp.status !== 502 && resp.status !== 503) return resp;
    await new Promise((r) => setTimeout(r, 2500));
  }
  return fetch(url, { redirect: "manual" });
}

async function runVerify() {
  let ok = 0;
  for (const r of ROUTES) {
    const resp = await fetchWithRetry(`${ORIGIN}${r}`);
    if (resp.status !== 200) {
      throw new Error(`[FAIL] ${resp.status} ${r}`);
    }
    const text = await resp.text();
    if (!text.includes("ChoirBellbird")) throw new Error(`[FAIL] Missing brand on ${r}`);
    console.log(`[PASS] 200 ${r}`);
    ok++;
  }
  console.log(`VERIFY COMPLETE: ${ok}/${ROUTES.length}`);
}

async function runIntegration() {
  let checks = 0;
  const h = await fetch(`${ORIGIN}/api/health`);
  const hj = await h.json();
  if (h.status !== 200 || !hj.ok || hj.count < 150) throw new Error(`SM-08 health failed: ${h.status} ${JSON.stringify(hj)}`);
  console.log(`[PASS] SM-08 health count=${hj.count} priced=${hj.priced}`); checks++;

  const d = await fetch(`${ORIGIN}/api/discovery/items`);
  const dj = await d.json();
  if (d.status !== 200 || !dj.ok || !Array.isArray(dj.items) || dj.items.length < 5) throw new Error(`SM-08 discovery failed: ${d.status} ${JSON.stringify(dj)}`);
  console.log(`[PASS] SM-08 discovery active=${dj.items.length}`); checks++;

  const nf = await fetch(`${ORIGIN}/nonexistent-route-check-404`);
  if (nf.status !== 404) throw new Error(`SM-08 404 failed: ${nf.status}`);
  console.log("[PASS] SM-08 custom 404"); checks++;

  const gate = await fetch(`${ORIGIN}/api/export/workbook?mode=pro`);
  if (gate.status !== 401) throw new Error(`SM-08 pro gate failed: ${gate.status}`);
  console.log("[PASS] SM-08 pro workbook 401 gate"); checks++;

  const sample = await fetch(`${ORIGIN}/api/export/workbook?mode=sample&attendance=250&campuses=2&cycle=annual`);
  const buf = await sample.arrayBuffer();
  if (sample.status !== 200 || buf.byteLength < 2500) throw new Error(`SM-08 sample xlsx failed: ${sample.status} ${buf.byteLength}`);
  console.log(`[PASS] SM-08 sample xlsx bytes=${buf.byteLength}`); checks++;

  console.log(`INTEGRATION COMPLETE: ${checks}/5`);
}

if (mode === "integration") runIntegration().catch((e) => { console.error(e); process.exit(1); });
else runVerify().catch((e) => { console.error(e); process.exit(1); });
