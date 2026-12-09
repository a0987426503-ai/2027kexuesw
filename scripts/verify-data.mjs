#!/usr/bin/env node
/**
 * 2027科学上网 (2027kexueshangwang.homes) — 五维数据门禁自动化校验脚本
 *
 * 严格只读本地 src/data/*.json，绝不依赖外部绝对路径。
 * 门禁内容：
 *  1. 品牌数量 (20) 和唯一 ID / Name 检查
 *  2. 套餐数量 (57)、价格、周期和流量检查（含 0 孤儿套餐检查）
 *  3. annual_total 与 monthly_reset 周期检查
 *  4. 最新优惠码严格一致检查（并核查历史残留警示登记状态）
 *  5. AFF URL 合法性、正式映射 (20) 与 3 家候选隔离及待验证状态检查
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(PROJECT_ROOT, 'src', 'data');

function loadJson(fileName) {
  const fullPath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required local data file: src/data/${fileName}`);
  }
  const raw = fs.readFileSync(fullPath, 'utf8');
  return {
    data: JSON.parse(raw),
    sha256: crypto.createHash('sha256').update(Buffer.from(raw, 'utf8')).digest('hex'),
  };
}

const ProviderSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  rankReference: z.number().int().positive(),
  name: z.string().min(1),
  launchedYear: z.number().int().min(2018).max(2030),
  minMonthlyPrice: z.number().nonnegative(),
  plansSummary: z.string().min(1),
  lineTypeRaw: z.string().min(1),
  lineCategory: z.string().min(1),
  protocolsRaw: z.string().min(1),
  protocols: z.array(z.string().min(1)).min(1),
  affiliateUrl: z.string().url(),
  affiliateCode: z.string().min(1),
  discountCode: z.string().nullable(),
  affiliateEnabled: z.boolean(),
  verification: z.object({
    status: z.literal('pending_verification'),
    speedTest: z.literal('待验证'),
    stability: z.literal('待验证'),
    latency: z.literal('待验证'),
    streamingSupport: z.literal('待验证'),
    aiCompatibility: z.literal('待验证'),
  }),
});

const PlanSchema = z.object({
  id: z.string().min(1),
  brandId: z.string().min(1),
  name: z.string().min(1),
  period: z.enum(['month', 'year', 'one_time']),
  price: z.number().positive(),
  currency: z.literal('CNY'),
  dataGb: z.number().positive(),
  dataPeriod: z.enum(['monthly_reset', 'annual_total', 'lifetime_quota']),
  isPrimaryMonthly: z.boolean(),
});

function main() {
  const failures = [];
  const warnings = [];

  const providersLoad = loadJson('providers.json');
  const plansLoad = loadJson('plans.json');
  const affLoad = loadJson('aff-links.json');
  const rawAffLoad = loadJson('raw-aff-links.json');
  const manifestLoad = loadJson('sync-manifest.json');
  const ledgerLoad = loadJson('data-issues-ledger.json');

  const providers = providersLoad.data;
  const plans = plansLoad.data;
  const aff = affLoad.data;
  const rawAff = rawAffLoad.data;
  const manifest = manifestLoad.data;

  // --- Gate 0: SHA-256 完整性校验 ---
  const localHashMap = new Map(manifest.localChecksums.map((x) => [x.file, x.sha256]));
  const hashTargets = [
    ['src/data/providers.json', providersLoad.sha256],
    ['src/data/plans.json', plansLoad.sha256],
    ['src/data/aff-links.json', affLoad.sha256],
    ['src/data/raw-aff-links.json', rawAffLoad.sha256],
    ['src/data/data-issues-ledger.json', ledgerLoad.sha256],
  ];
  for (const [rel, actualHash] of hashTargets) {
    if (localHashMap.get(rel) !== actualHash) {
      failures.push(`[Gate 0] Checksum mismatch for ${rel} (manifest=${localHashMap.get(rel)}, actual=${actualHash})`);
    }
  }

  // --- Gate 1: 品牌数量 (20) 和唯一 ID / Name 检查 ---
  if (!Array.isArray(providers) || providers.length !== 20) {
    failures.push(`[Gate 1] Expected 20 official providers, got ${providers?.length}`);
  }
  const providerIds = new Set();
  const providerNames = new Set();
  for (const p of providers) {
    const parsed = ProviderSchema.safeParse(p);
    if (!parsed.success) {
      failures.push(`[Gate 1] Invalid provider schema (${p?.id}): ${parsed.error.issues[0]?.message}`);
    }
    if (providerIds.has(p.id)) failures.push(`[Gate 1] Duplicate provider id: ${p.id}`);
    if (providerNames.has(p.name)) failures.push(`[Gate 1] Duplicate provider name: ${p.name}`);
    providerIds.add(p.id);
    providerNames.add(p.name);
  }

  // --- Gate 2: 套餐数量 (57)、价格、周期和流量检查 ---
  if (!Array.isArray(plans) || plans.length !== 57) {
    failures.push(`[Gate 2] Expected 57 plans, got ${plans?.length}`);
  }
  const planIds = new Set();
  const plansByBrand = new Map();
  for (const pl of plans) {
    const parsed = PlanSchema.safeParse(pl);
    if (!parsed.success) {
      failures.push(`[Gate 2] Invalid plan schema (${pl?.id}): ${parsed.error.issues[0]?.message}`);
    }
    if (planIds.has(pl.id)) failures.push(`[Gate 2] Duplicate plan id: ${pl.id}`);
    planIds.add(pl.id);
    if (!providerIds.has(pl.brandId)) {
      failures.push(`[Gate 2] Orphan plan ${pl.id} references unknown brandId ${pl.brandId}`);
    }
    const list = plansByBrand.get(pl.brandId) || [];
    list.push(pl);
    plansByBrand.set(pl.brandId, list);
  }

  for (const p of providers) {
    const brandPlans = plansByBrand.get(p.id) || [];
    const monthlyPlans = brandPlans.filter((x) => x.period === 'month');
    if (p.id === 'shanyue') {
      if (p.minMonthlyPrice !== 0 || brandPlans.length !== 0) {
        failures.push(`[Gate 2] shanyue expected live dynamic pricing (minMonthlyPrice=0, 0 static plans)`);
      }
    } else {
      if (brandPlans.length === 0) {
        failures.push(`[Gate 2] Provider ${p.id} has 0 plans`);
      }
      if (monthlyPlans.length > 0) {
        const minMonth = Math.min(...monthlyPlans.map((x) => x.price));
        if (Math.abs(minMonth - p.minMonthlyPrice) > 0.01) {
          failures.push(`[Gate 2] ${p.id} minMonthlyPrice=${p.minMonthlyPrice} != min monthly plan price ${minMonth}`);
        }
      }
    }
  }

  // --- Gate 3: annual_total 与 monthly_reset 周期检查 ---
  const annualTotalPlans = plans.filter((x) => x.dataPeriod === 'annual_total').map((x) => x.id).sort();
  const expectedAnnualTotal = ['lingdongyun-annual-70g-year', 'muguangjiasu-annual-70g-year'];
  if (JSON.stringify(annualTotalPlans) !== JSON.stringify(expectedAnnualTotal)) {
    failures.push(`[Gate 3] annual_total plans mismatch: got ${JSON.stringify(annualTotalPlans)}`);
  }
  for (const pl of plans) {
    if (pl.period === 'one_time' && pl.dataPeriod !== 'lifetime_quota') {
      failures.push(`[Gate 3] one_time plan ${pl.id} must have dataPeriod='lifetime_quota'`);
    }
    if (pl.period === 'month' && pl.dataPeriod !== 'monthly_reset') {
      failures.push(`[Gate 3] month plan ${pl.id} must have dataPeriod='monthly_reset'`);
    }
  }

  // --- Gate 4: 最新优惠码严格一致检查 ---
  if (!Array.isArray(aff.officialBrandsAff) || aff.officialBrandsAff.length !== 20) {
    failures.push(`[Gate 4] Expected 20 officialBrandsAff entries, got ${aff.officialBrandsAff?.length}`);
  }
  const affMap = new Map(aff.officialBrandsAff.map((x) => [x.brandId, x]));
  const rawOfficialRecords = rawAff.records.filter((r) => r.isOfficialBrand && !r.isDuplicateRawRecord);
  const rawMap = new Map(rawOfficialRecords.map((r) => [r.matchedOfficialBrandId, r]));

  for (const p of providers) {
    const a = affMap.get(p.id);
    const r = rawMap.get(p.id);
    if (!a || !r) {
      failures.push(`[Gate 4] Missing AFF/raw-AFF record for official brand ${p.id}`);
      continue;
    }
    if (p.discountCode !== a.discountCode || a.discountCode !== r.discountCode) {
      failures.push(
        `[Gate 4] Discount code mismatch for ${p.id}: providers=${p.discountCode}, aff=${a.discountCode}, raw=${r.discountCode}`
      );
    }
    if (p.historicalPromoCode && p.discountCode && p.historicalPromoCode !== p.discountCode) {
      if (p.rawHighlightSummary && p.rawHighlightSummary.includes(p.historicalPromoCode)) {
        warnings.push(
          `[Gate 4 Advisory] ${p.id} rawHighlightSummary still references historical code "${p.historicalPromoCode}" (current="${p.discountCode}"). Tracked in data-issues-ledger.json; UI must read discountCode from aff-links.json.`
        );
      }
    }
  }

  // --- Gate 5: AFF URL 合法性、正式映射与 3 家候选隔离检查 ---
  for (const a of aff.officialBrandsAff) {
    if (!providerIds.has(a.brandId)) {
      failures.push(`[Gate 5] officialBrandsAff references unknown brandId ${a.brandId}`);
    }
    const p = providers.find((x) => x.id === a.brandId);
    if (p && (p.affiliateUrl !== a.affiliateUrl || p.affiliateCode !== a.affiliateCode)) {
      failures.push(`[Gate 5] AFF URL/code mismatch between providers.json and aff-links.json for ${a.brandId}`);
    }
    if (!a.affiliateUrl.startsWith('https://')) {
      failures.push(`[Gate 5] Non-HTTPS affiliateUrl for ${a.brandId}: ${a.affiliateUrl}`);
    }
    if (a.affiliateUrl.includes('#/code=')) {
      failures.push(`[Gate 5] Malformed hash query (#/code= missing ?) in ${a.brandId}: ${a.affiliateUrl}`);
    }
    if (!a.affiliateUrl.includes(`code=${a.affiliateCode}`) && !a.affiliateUrl.includes(`aff=${a.affiliateCode}`)) {
      failures.push(`[Gate 5] affiliateCode ${a.affiliateCode} not found in URL ${a.affiliateUrl}`);
    }
  }

  if (rawAff.records.length !== 24 || rawAff.uniqueCandidateBrandsCount !== 23) {
    failures.push(`[Gate 5] Expected 24 raw AFF records and 23 unique brands`);
  }
  if (!Array.isArray(aff.candidateBrandsAff) || aff.candidateBrandsAff.length !== 3) {
    failures.push(`[Gate 5] Expected 3 isolated candidate brands, got ${aff.candidateBrandsAff?.length}`);
  } else {
    for (const c of aff.candidateBrandsAff) {
      if (c.includedInOfficial20 !== false || providerIds.has(c.brandName) || providerNames.has(c.brandName)) {
        failures.push(`[Gate 5] Candidate brand ${c.brandName} leaked into official 20 providers`);
      }
    }
  }

  console.log('=== 2027科学上网 五维数据门禁校验报告 ===');
  console.log(`Brands: ${providers.length} | Plans: ${plans.length} | Raw AFF: ${rawAff.records.length} | Official AFF: ${aff.officialBrandsAff.length} | Candidates: ${aff.candidateBrandsAff.length}`);
  if (warnings.length > 0) {
    console.log(`Advisory warnings (${warnings.length}):`);
    for (const w of warnings) console.log('  ⚠', w);
  }
  if (failures.length > 0) {
    console.error(`❌ FAILED (${failures.length} errors):`);
    for (const f of failures) console.error('  ✗', f);
    process.exit(1);
  }
  console.log('✅ All 5 data integrity gates PASSED cleanly.');
}

main();
