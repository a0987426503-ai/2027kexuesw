#!/usr/bin/env node
/**
 * 2027科学上网 — IndexNow 系统全项核验脚本
 *
 * 用法：
 *   node scripts/indexnow-verify.mjs               # 本地构建与逻辑/过滤/增量/错误处理全量自检
 *   node scripts/indexnow-verify.mjs --probe-api   # 额外向 https://api.indexnow.org/indexnow 发起受控实网探测
 *   node scripts/indexnow-verify.mjs --require-live # 强制要求正式域名 Key 文件已返回 HTTP 200
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DIST_DIR,
  MAX_URLS_PER_BATCH,
  PROJECT_ROOT,
  chunkUrlBatches,
  collectEligibleUrlsFromDist,
  computeNextRetryAt,
  dedupeUrlList,
  discoverIndexNowKey,
  evaluateUrlEligibility,
  extractSubstantiveContentHash,
  interpretIndexNowStatus,
  planIncrementalDiff,
  submitBatchToIndexNow,
  verifyLiveKeyLocation,
} from './indexnow-submit.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const probeApi = args.has('--probe-api');
  const requireLive = args.has('--require-live');

  console.log('=== 2027科学上网 IndexNow 全维度校验 ===');

  // 1. Key 格式、UTF-8 编码与零泄漏检查
  const keyInfo = discoverIndexNowKey(PROJECT_ROOT);
  assert.match(keyInfo.fileName, /^[a-f0-9]{32}\.txt$/);
  assert.equal(Buffer.byteLength(keyInfo.key, 'utf8'), 32);
  console.log(`[1/9] API Key 格式与 UTF-8 检查 PASSED: ${keyInfo.maskedFilePath} (SHA-256=${keyInfo.keyFingerprintSha256.slice(0, 16)}...)`);

  const scanDirs = [
    ...walkFiles(path.join(PROJECT_ROOT, 'src')),
    path.join(PROJECT_ROOT, 'package.json'),
    ...walkFiles(path.join(PROJECT_ROOT, 'scripts')),
    ...walkFiles(path.join(PROJECT_ROOT, 'reports')).filter((p) => !p.endsWith('.png')),
  ];
  for (const filePath of scanDirs) {
    if (!fs.existsSync(filePath)) continue;
    const text = fs.readFileSync(filePath, 'utf8');
    assert.equal(
      text.includes(keyInfo.key),
      false,
      `Security violation: raw IndexNow key leaked in ${path.relative(PROJECT_ROOT, filePath)}`
    );
  }
  console.log('[2/9] Key 防泄漏扫描 PASSED (src/scripts/package.json/reports 均无明文 Key)');

  // 2. 构建产物 TXT、robots.txt、_headers 检查
  assert.equal(keyInfo.distPresent, true, `Missing dist/${keyInfo.maskedKey}.txt. Run npm run build first.`);
  assert.equal(keyInfo.distMatches, true, 'dist key TXT content does not match public key TXT.');
  const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
  assert.equal(robotsTxt.includes('Allow: /'), true, 'robots.txt must allow /');
  assert.equal(robotsTxt.includes('.txt'), false, 'robots.txt must not block key txt file');
  const headersTxt = fs.readFileSync(path.join(PROJECT_ROOT, 'public', '_headers'), 'utf8');
  assert.equal(/\/\*[\s\S]*X-Robots-Tag:\s*noindex/i.test(headersTxt.split('/go/*')[0]), false, '_headers must not noindex root txt');
  console.log('[3/9] 构建产物 dist/<KEY>.txt 与 robots/_headers 兼容性 PASSED');

  // 3. 正式域名 Key 文件在线访问核查
  const liveKeyCheck = await verifyLiveKeyLocation(keyInfo);
  if (requireLive) {
    assert.equal(liveKeyCheck.verified, true, `Live keyLocation verification failed: ${liveKeyCheck.error}`);
  }
  console.log(
    `[4/9] 正式域名 Key 访问核查: ${liveKeyCheck.status} (HTTP ${liveKeyCheck.httpStatus ?? 'N/A'}${liveKeyCheck.verified ? ' - 已在线匹配' : ' - 未上线部署，保持待生产环境验证'})`
  );

  // 4. Sitemap URL 解析、noindex / 非正式域名 / 404 / 非 Canonical 过滤检查
  const collected = collectEligibleUrlsFromDist({ distDir: DIST_DIR });
  assert.ok(collected.eligiblePages.length >= 55, `Expected >= 55 eligible URLs, got ${collected.eligiblePages.length}`);
  assert.equal(collected.filteredOut.length, 0, 'Built sitemap should not contain excluded URLs');
  const eligibleSet = new Set(collected.eligiblePages.map((p) => p.url));

  const negativeCases = [
    ['https://2027kexueshangwang.homes/go/huanqiuti/', 'excluded_prefix'],
    ['https://2027kexueshangwang.homes/providers/candidates/', 'excluded_prefix'],
    ['https://2027kexueshangwang.homes/seo-audit.json', 'excluded_prefix'],
    ['https://2027kexueshangwang.homes/tracking-schema.json', 'excluded_prefix'],
    ['https://2027kexueshangwang.homes/404/', 'excluded_prefix'],
    ['https://2027kexueshangwang.homes/non-existent-page-xyz/', 'missing_in_dist_404'],
    ['http://2027kexueshangwang.homes/', 'non_official_domain'],
    ['https://preview.2027kexueshangwang.pages.dev/', 'non_official_domain'],
    ['https://2027kexueshangwang.homes/?utm=test', 'has_query_or_hash'],
  ];
  for (const [badUrl, expectedPrefix] of negativeCases) {
    assert.equal(eligibleSet.has(badUrl), false, `Excluded URL accidentally in eligibleSet: ${badUrl}`);
    const check = evaluateUrlEligibility(badUrl, { distDir: DIST_DIR });
    assert.equal(check.eligible, false, `Expected ineligible for ${badUrl}`);
    assert.ok(check.reason.startsWith(expectedPrefix), `Expected ${expectedPrefix} for ${badUrl}, got ${check.reason}`);
  }
  console.log(`[5/9] Sitemap 解析 (${collected.eligiblePages.length} 条可索引页) 与黑名单过滤 (${negativeCases.length} 类负样本) PASSED`);

  // 5. 重复 URL 去重与万级分批上限检查
  const deduped = dedupeUrlList([
    { url: 'https://2027kexueshangwang.homes/', reason: 'retry', contentHash: 'h1' },
    { url: 'https://2027kexueshangwang.homes/', reason: 'modified', contentHash: 'h2' },
    { url: 'https://2027kexueshangwang.homes/providers/', reason: 'added', contentHash: 'h3' },
  ]);
  assert.equal(deduped.length, 2);
  assert.equal(deduped.find((d) => d.url === 'https://2027kexueshangwang.homes/')?.reason, 'modified');

  const bigList = Array.from({ length: MAX_URLS_PER_BATCH + 5 }, (_, i) => ({ url: `https://2027kexueshangwang.homes/p/${i}/` }));
  const bigBatches = chunkUrlBatches(bigList, MAX_URLS_PER_BATCH);
  assert.equal(bigBatches.length, 2);
  assert.equal(bigBatches[0].length, MAX_URLS_PER_BATCH);
  assert.equal(bigBatches[1].length, 5);
  console.log(`[6/9] 重复 URL 防护与官方分批上限 (${MAX_URLS_PER_BATCH}/批 -> 10005 条拆为 2 批) PASSED`);

  // 6. 实质内容摘要与增量 / CSS隔离 / 删除识别检查
  const baseHtml = `<!doctype html><html><head><title>测试文章</title><meta name="description" content="说明"><link rel="canonical" href="https://2027kexueshangwang.homes/guides/demo/"><link rel="stylesheet" href="/_astro/BaseLayout.AAA111.css"><style>body{color:#000}</style></head><body><header>旧导航</header><main><h1>标题</h1><p>正文内容 V1</p></main><footer>旧页脚</footer><script src="/_astro/app.111.js"></script></body></html>`;
  const cssOnlyChangedHtml = `<!doctype html><html><head><title>测试文章</title><meta name="description" content="说明"><link rel="canonical" href="https://2027kexueshangwang.homes/guides/demo/"><link rel="stylesheet" href="/_astro/BaseLayout.ZZZ999.css"><style>body{color:#111;margin:0}</style></head><body><header>新导航按钮</header><main><h1>标题</h1><p>正文内容 V1</p></main><footer>新页脚年份</footer><script src="/_astro/app.999.js"></script></body></html>`;
  const contentEditedHtml = baseHtml.replace('正文内容 V1', '正文内容 V2 实测更新');

  const hashBase = extractSubstantiveContentHash(baseHtml);
  const hashCssOnly = extractSubstantiveContentHash(cssOnlyChangedHtml);
  const hashEdited = extractSubstantiveContentHash(contentEditedHtml);
  assert.equal(hashCssOnly, hashBase, 'CSS/header/footer-only edit must not change article substantive hash');
  assert.notEqual(hashEdited, hashBase, 'Substantive body edit must alter content hash');

  const mockState = {
    trackedUrls: {
      'https://2027kexueshangwang.homes/guides/kept/': { contentHash: hashBase },
      'https://2027kexueshangwang.homes/guides/edited/': { contentHash: hashBase },
      'https://2027kexueshangwang.homes/guides/removed/': { contentHash: hashBase },
    },
    pendingQueue: [],
  };
  const mockPages = [
    { url: 'https://2027kexueshangwang.homes/guides/kept/', contentHash: hashCssOnly },
    { url: 'https://2027kexueshangwang.homes/guides/edited/', contentHash: hashEdited },
    { url: 'https://2027kexueshangwang.homes/guides/brand-new/', contentHash: hashEdited },
  ];
  const diff = planIncrementalDiff({ state: mockState, eligiblePages: mockPages, forceAll: false });
  assert.equal(diff.counts.unchangedSkippedCount, 1, 'Unchanged URL (or CSS-only change) should be skipped');
  assert.equal(diff.counts.addedCount, 1);
  assert.equal(diff.counts.modifiedCount, 1);
  assert.equal(diff.counts.deletedCount, 1);
  assert.equal(diff.candidates.find((c) => c.url.endsWith('/brand-new/'))?.reason, 'added');
  assert.equal(diff.candidates.find((c) => c.url.endsWith('/edited/'))?.reason, 'modified');
  assert.equal(diff.candidates.find((c) => c.url.endsWith('/removed/'))?.reason, 'deleted');
  console.log('[7/9] 仅改 CSS 不误触 + 新增/实质修改/删除 URL 增量识别 PASSED');

  // 7. HTTP 状态码解析与退避重队列逻辑验证
  for (const code of [200, 202, 400, 403, 422, 429]) {
    assert.ok(interpretIndexNowStatus(code).includes(`HTTP ${code}`), `Missing explicit status label for ${code}`);
  }
  const res202 = await submitBatchToIndexNow({
    key: keyInfo.key,
    keyLocation: keyInfo.keyLocation,
    urlList: ['https://2027kexueshangwang.homes/'],
    fetchImpl: async () => new Response('', { status: 202 }),
  });
  assert.equal(res202.accepted, true);
  assert.equal(res202.acceptedCount, 1);

  const res429 = await submitBatchToIndexNow({
    key: keyInfo.key,
    keyLocation: keyInfo.keyLocation,
    urlList: ['https://2027kexueshangwang.homes/'],
    fetchImpl: async () => new Response('rate limited', { status: 429 }),
  });
  assert.equal(res429.accepted, false);
  assert.equal(res429.failedCount, 1);
  const retryAt1 = Date.parse(computeNextRetryAt(1, 1000000));
  const retryAt2 = Date.parse(computeNextRetryAt(2, 1000000));
  assert.ok(retryAt2 > retryAt1, 'Exponential backoff must increase retry interval');
  console.log('[8/9] HTTP 200/202/400/403/422/429 状态分类与指数退避重试 PASSED');

  // 8. 可选实网 API 请求与错误响应测试（仅在 --probe-api 时向 api.indexnow.org 发起真实探测）
  if (probeApi) {
    const liveValidShape = await submitBatchToIndexNow({
      key: keyInfo.key,
      keyLocation: keyInfo.keyLocation,
      urlList: ['https://2027kexueshangwang.homes/'],
    });
    const liveInvalidPayload = await submitBatchToIndexNow({
      host: '2027kexueshangwang.homes',
      key: keyInfo.key,
      keyLocation: keyInfo.keyLocation,
      urlList: ['https://invalid-mismatch-host.example/'],
    });
    console.log(`[9/9] 实网 IndexNow API 请求与错误处理测试完成:`);
    console.log(`      合法格式探测 (keyLocation 当前 ${liveKeyCheck.httpStatus ?? 'N/A'}) -> HTTP ${liveValidShape.httpStatus ?? 'ERR'} | ${liveValidShape.statusMeaning}`);
    console.log(`      跨域名错误探测 (expected 4xx)               -> HTTP ${liveInvalidPayload.httpStatus ?? 'ERR'} | ${liveInvalidPayload.statusMeaning}`);
  } else {
    console.log('[9/9] 实网 API 探测跳过（可通过 `node scripts/indexnow-verify.mjs --probe-api` 主动触发）。');
  }

  console.log('✅ IndexNow 全项核验 PASSED。');
}

main().catch((err) => {
  console.error('❌ IndexNow 核验失败:', err);
  process.exit(1);
});
