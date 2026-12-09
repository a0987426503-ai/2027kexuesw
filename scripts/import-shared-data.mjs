#!/usr/bin/env node
/**
 * 2027科学上网 (2027kexueshangwang.homes) — 只读上游数据导入与异常台账生成脚本
 *
 * 规则：
 * 1. 仅以只读方式读取上游数据源，严禁写入、修改或删除源项目任何文件。
 * 2. 禁止在未经证据确认前擅自篡改原始价格、流量、周期、优惠码或 AFF URL。
 * 3. 导入至独立数据目录 src/data/，并生成 SHA-256 指纹与问题台账。
 * 4. 构建与运行时仅读取 src/data/，绝不依赖外部本地绝对路径。
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(PROJECT_ROOT, 'src', 'data');

const DEFAULT_UPSTREAM_ROOT = process.env.UPSTREAM_SHARED_DATA_DIR || 'D:\\公司赞助\\2027tizishangwang.blog';

function parseSourceDirArg() {
  const idx = process.argv.indexOf('--source-dir');
  if (idx !== -1 && process.argv[idx + 1]) {
    return path.resolve(process.argv[idx + 1]);
  }
  return path.resolve(DEFAULT_UPSTREAM_ROOT);
}

function sha256Buffer(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function readUpstreamFile(absPath) {
  if (!fs.existsSync(absPath)) {
    throw new Error(`Upstream read-only source not found: ${absPath}`);
  }
  const buf = fs.readFileSync(absPath);
  return {
    absPath,
    sha256: sha256Buffer(buf),
    bytes: buf.length,
    text: buf.toString('utf8'),
  };
}

function writeJsonWithHash(fileName, data) {
  const outPath = path.join(DATA_DIR, fileName);
  const jsonText = JSON.stringify(data, null, 2) + '\n';
  fs.writeFileSync(outPath, jsonText, 'utf8');
  return {
    file: `src/data/${fileName}`,
    sha256: sha256Buffer(Buffer.from(jsonText, 'utf8')),
    bytes: Buffer.byteLength(jsonText, 'utf8'),
  };
}

function main() {
  const upstreamRoot = parseSourceDirArg();
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const upstreamFiles = {
    brands: readUpstreamFile(path.join(upstreamRoot, 'src', 'data', 'brands', 'brands.json')),
    plans: readUpstreamFile(path.join(upstreamRoot, 'src', 'data', 'plans', 'plans.json')),
    affLinks: readUpstreamFile(path.join(upstreamRoot, 'src', 'data', 'aff-links.json')),
    rawAffLinks: readUpstreamFile(path.join(upstreamRoot, 'src', 'data', 'raw-aff-links.json')),
    affSourceTxt: readUpstreamFile(path.join(upstreamRoot, 'aff-source.txt')),
  };

  const brandsRaw = JSON.parse(upstreamFiles.brands.text);
  const plansRaw = JSON.parse(upstreamFiles.plans.text);
  const affRaw = JSON.parse(upstreamFiles.affLinks.text);
  const rawAff = JSON.parse(upstreamFiles.rawAffLinks.text);

  const importedAt = new Date().toISOString();

  // 1. 规范化存储 20 家正式品牌（原封保留原始字段，仅剥离旧站主观文案为 rawHighlightSummary 供只读参考，并保持待验证状态）
  const normalizedProviders = brandsRaw.map((b) => ({
    id: b.id,
    slug: b.slug,
    rankReference: b.rank,
    name: b.name,
    launchedYear: b.launched_year,
    minMonthlyPrice: b.min_monthly_price,
    plansSummary: b.plans_summary,
    lineTypeRaw: b.line_type_raw,
    lineCategory: b.line_category,
    protocolsRaw: b.protocols_raw,
    protocols: b.protocols,
    deviceLimitType: b.device_limit_type,
    clientSupport: b.client_support,
    refundPolicy: b.refund_policy,
    dataUpdatedAt: b.data_updated_at,
    rawHighlightSummary: b.highlight_summary,
    affiliateUrl: b.affiliateUrl,
    affiliateCode: b.affiliateCode,
    discountCode: b.discountCode,
    historicalAffiliateUrl: b.historicalAffiliateUrl,
    historicalPromoCode: b.historicalPromoCode,
    affiliateEnabled: b.affiliateEnabled,
    affiliateStatus: b.affiliateStatus,
    verification: {
      status: b.verificationStatus || 'pending_verification',
      speedTest: b.speedTest || '待验证',
      stability: b.stability || '待验证',
      latency: b.latency || '待验证',
      streamingSupport: b.streamingSupport || '待验证',
      aiCompatibility: b.aiCompatibility || '待验证',
    },
  }));

  // 2. 规范化存储 57 条套餐（原封保留原始金额、周期、流量、reset 口径）
  const normalizedPlans = plansRaw.map((p) => ({
    id: p.id,
    brandId: p.brand_id,
    name: p.name,
    period: p.period,
    price: p.price,
    currency: p.currency,
    dataGb: p.data_gb,
    dataPeriod: p.data_period,
    isPrimaryMonthly: Boolean(p.is_primary_monthly),
    note: p.note || '',
    sourceStatus: p.status,
    verifiedAt: p.verifiedAt,
  }));

  // 3. 检测并生成数据异常问题台账（不修改原始值，仅标注影响范围与修复建议）
  const issues = [];
  const affByBrand = new Map(affRaw.officialBrandsAff.map((a) => [a.brandId, a]));

  for (const b of normalizedProviders) {
    const aff = affByBrand.get(b.id);
    // 3a. 历史文案（rawHighlightSummary）中是否残留历史优惠码与当前最新 discountCode 冲突
    if (b.historicalPromoCode && b.discountCode && b.historicalPromoCode !== b.discountCode) {
      if (b.rawHighlightSummary && b.rawHighlightSummary.includes(b.historicalPromoCode) && !b.rawHighlightSummary.includes(b.discountCode)) {
        issues.push({
          issueId: `ISSUE-COPY-${b.id}`,
          severity: 'high',
          category: 'historical_promo_residue_in_summary',
          brandId: b.id,
          brandName: b.name,
          preservedOriginalValues: {
            currentDiscountCode: b.discountCode,
            historicalPromoCode: b.historicalPromoCode,
            rawHighlightSummaryExcerpt: b.rawHighlightSummary,
          },
          affectedScope: `品牌简介原文 (${b.id})`,
          recommendation: `新站正文严禁复用 rawHighlightSummary，前端优惠码统一从 aff-links.json 渲染 (${b.discountCode})，待内容上线前重写独立简介。`,
          status: 'open_preserved_original',
        });
      }
    }

    // 3b. 最新 AFF URL 或优惠码与历史基线发生变更
    if (aff && (aff.affiliateUrl !== aff.historicalAffiliateUrl || aff.discountCode !== aff.historicalPromoCode)) {
      issues.push({
        issueId: `ISSUE-AFF-DIFF-${b.id}`,
        severity: 'medium',
        category: 'aff_or_promo_changed_from_historical',
        brandId: b.id,
        brandName: b.name,
        preservedOriginalValues: {
          currentAffiliateUrl: aff.affiliateUrl,
          historicalAffiliateUrl: aff.historicalAffiliateUrl,
          currentDiscountCode: aff.discountCode,
          historicalPromoCode: aff.historicalPromoCode,
          hasMissingQuestionMarkInHistorical: Boolean(aff.historicalAffiliateUrl && aff.historicalAffiliateUrl.includes('#/code=')),
        },
        affectedScope: `品牌跳转映射 /go/${b.id}/ 与优惠码展示`,
        recommendation: '严格以 latest-confirmed-24 最新链接为准，禁止回退历史链接；无优惠码项前端明确标注“暂无优惠码”，并周期性探针验证可达性。',
        status: 'tracked_using_latest_confirmed',
      });
    }
  }

  // 3c. 年付 annual_total 周期语义风险
  for (const p of normalizedPlans) {
    if (p.period === 'year' && p.dataPeriod === 'annual_total') {
      issues.push({
        issueId: `ISSUE-PERIOD-${p.id}`,
        severity: 'high',
        category: 'annual_total_quota_semantics',
        brandId: p.brandId,
        brandName: normalizedProviders.find((x) => x.id === p.brandId)?.name || p.brandId,
        preservedOriginalValues: {
          planId: p.id,
          planName: p.name,
          price: p.price,
          dataGb: p.dataGb,
          dataPeriod: p.dataPeriod,
        },
        affectedScope: `套餐展示卡片、算价器 (/calculator/) 与年付对比文章`,
        recommendation: '前端必须显式渲染“整年总计流量（非每月重置）”警示徽章，算价逻辑按 price / dataGb 计费，严禁除以 12 月流量。',
        status: 'tracked_guarded_by_schema',
      });
    }
    if (p.name.includes('~')) {
      issues.push({
        issueId: `ISSUE-RANGE-${p.id}`,
        severity: 'low',
        category: 'ambiguous_quota_range',
        brandId: p.brandId,
        brandName: normalizedProviders.find((x) => x.id === p.brandId)?.name || p.brandId,
        preservedOriginalValues: {
          planId: p.id,
          planName: p.name,
          dataGbNumericLowerBound: p.dataGb,
          note: p.note,
        },
        affectedScope: `套餐名称与单 GB 计算 (${p.id})`,
        recommendation: '单 GB 成本按保守下限 (30GB) 测算并同时附注官方标称区间 (30~50GB)，需后续核验官方实际配额规则。',
        status: 'open_preserved_original',
      });
    }
  }

  // 3d. 闪跃静态套餐 0 价与无套餐边界
  const shanyue = normalizedProviders.find((b) => b.id === 'shanyue');
  if (shanyue) {
    issues.push({
      issueId: 'ISSUE-DYNAMIC-shanyue',
      severity: 'medium',
      category: 'live_dynamic_pricing_zero_placeholder',
      brandId: 'shanyue',
      brandName: shanyue.name,
      preservedOriginalValues: {
        minMonthlyPrice: shanyue.minMonthlyPrice,
        plansCount: normalizedPlans.filter((p) => p.brandId === 'shanyue').length,
        lineCategory: shanyue.lineCategory,
      },
      affectedScope: '价格排序器、最低价筛选与算价器',
      recommendation: '保持 minMonthlyPrice=0 原值不变，前端展示层强制特判为“官网实时动态定价”，排除出低价升序排序避免误导为免费机场。',
      status: 'tracked_guarded_by_schema',
    });
  }

  // 3e. 原始 AFF 重复记录与待验证状态
  const duplicateRaw = rawAff.records.filter((r) => r.isDuplicateRawRecord);
  if (duplicateRaw.length > 0) {
    issues.push({
      issueId: 'ISSUE-RAW-AFF-DUPLICATE',
      severity: 'low',
      category: 'duplicate_raw_aff_record',
      brandId: duplicateRaw[0].matchedOfficialBrandId,
      brandName: duplicateRaw[0].normalizedName,
      preservedOriginalValues: duplicateRaw.map((d) => ({
        recordIndex: d.recordIndex,
        rawName: d.rawName,
        duplicateOfIndex: d.duplicateOfIndex,
        originalUrl: d.originalUrl,
      })),
      affectedScope: 'raw-aff-links.json 追溯记录',
      recommendation: '保留 24 条原始记录及重复标记，映射层以去重后 20 家正式 + 3 家候选为准。',
      status: 'tracked_deduplicated',
    });
  }

  // 4. 写入独立数据目录
  const writtenProviders = writeJsonWithHash('providers.json', normalizedProviders);
  const writtenPlans = writeJsonWithHash('plans.json', normalizedPlans);
  const writtenAff = writeJsonWithHash('aff-links.json', affRaw);
  const writtenRawAff = writeJsonWithHash('raw-aff-links.json', rawAff);
  const writtenIssues = writeJsonWithHash('data-issues-ledger.json', {
    generatedAt: importedAt,
    sourceVersion: affRaw.sourceVersion,
    totalIssuesCount: issues.length,
    issues,
  });

  const manifest = {
    schemaVersion: '1.0.0',
    project: '2027科学上网 (2027kexueshangwang.homes)',
    importMode: 'read_only_snapshot_copy',
    importedAt,
    sourceVersion: affRaw.sourceVersion,
    upstreamOriginNote: 'Read-only provenance recorded for audit; build/runtime never reads external directories.',
    counts: {
      officialProviders: normalizedProviders.length,
      plansTotal: normalizedPlans.length,
      rawAffRecords: rawAff.records.length,
      uniqueCandidateBrands: rawAff.uniqueCandidateBrandsCount,
      officialAffMappings: affRaw.officialBrandsAff.length,
      isolatedCandidateBrands: affRaw.candidateBrandsAff.length,
      pendingFieldVerificationProviders: normalizedProviders.filter(
        (b) => b.verification.status === 'pending_verification'
      ).length,
      trackedIssues: issues.length,
    },
    upstreamChecksums: Object.fromEntries(
      Object.entries(upstreamFiles).map(([k, v]) => [
        k,
        {
          fileName: path.basename(v.absPath),
          sha256: v.sha256,
          bytes: v.bytes,
        },
      ])
    ),
    localChecksums: [writtenProviders, writtenPlans, writtenAff, writtenRawAff, writtenIssues],
  };

  const writtenManifest = writeJsonWithHash('sync-manifest.json', manifest);

  console.log('✅ Read-only import completed cleanly.');
  console.log(`   Official providers : ${manifest.counts.officialProviders}`);
  console.log(`   Plans              : ${manifest.counts.plansTotal}`);
  console.log(`   Raw AFF records    : ${manifest.counts.rawAffRecords}`);
  console.log(`   Official AFF map   : ${manifest.counts.officialAffMappings}`);
  console.log(`   Isolated candidates: ${manifest.counts.isolatedCandidateBrands}`);
  console.log(`   Issues logged      : ${manifest.counts.trackedIssues}`);
  console.log(`   Manifest SHA-256   : ${writtenManifest.sha256}`);
}

main();
