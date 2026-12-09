#!/usr/bin/env node
/**
 * 2027科学上网 — IndexNow 自动提交通道与增量变更追踪脚本
 *
 * 用法：
 *   node scripts/indexnow-submit.mjs                   # 增量提交（仅新增 / 实质修改 / 已删除 / 到期重试）
 *   node scripts/indexnow-submit.mjs --all             # 首次或全量提交全部可索引页（≤ 10,000/批）
 *   node scripts/indexnow-submit.mjs --dry-run         # 仅计算变更集与批次，不发送外部 POST
 *   node scripts/indexnow-submit.mjs --all --dry-run   # 预演全量批次
 *   node scripts/indexnow-submit.mjs --force           # 忽略线上 keyLocation 未就绪预检直接请求 API
 *   node scripts/indexnow-submit.mjs --retry-now       # 立即重发 pendingQueue 中尚未到期的重试项
 *
 * 安全原则：
 *   1. 不在命令行日志、状态 JSON 或报告中写入完整 32 位 API Key，统一输出脱敏掩码与 SHA-256 指纹。
 *   2. 严格过滤 noindex、/go/、/providers/candidates/、/seo-audit.json、/tracking-schema.json、404 与非 Canonical URL。
 *   3. 不在 npm run build / prebuild 中自动全量提交。
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');
export const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
export const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
export const STATE_PATH = path.join(PROJECT_ROOT, 'src', 'data', 'indexnow-state.json');

export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const SITE_HOST = '2027kexueshangwang.homes';
export const SITE_ORIGIN = `https://${SITE_HOST}`;
export const MAX_URLS_PER_BATCH = 10000;
export const MAX_HISTORY_RECORDS = 30;

const FORBIDDEN_URL_PREFIXES = [
  '/go/',
  '/go',
  '/providers/candidates/',
  '/seo-audit.json',
  '/tracking-schema.json',
  '/404',
];

export const HTTP_STATUS_MEANINGS = {
  200: '提交成功（HTTP 200 OK）：URL 列表已成功接收（注意：仅代表接收，不等同于搜索引擎已立即收录）',
  202: '请求已接收，等待验证（HTTP 202 Accepted）：已进入异步验证队列（注意：不代表最终已收录）',
  400: '请求格式错误（HTTP 400 Bad Request）：JSON 请求体、字段名或格式非法',
  403: 'Key 验证失败（HTTP 403 Forbidden）：线上 keyLocation 验证文件不可访问或内容与 key 不匹配',
  422: 'URL 或 Key 不符合要求（HTTP 422 Unprocessable Entity）：URL 不归属指定 host 或存在非法参数',
  429: '请求频率限制（HTTP 429 Too Many Requests）：触发限流保护，已加入退避重试队列',
};

export function interpretIndexNowStatus(status) {
  if (HTTP_STATUS_MEANINGS[status]) return HTTP_STATUS_MEANINGS[status];
  if (status >= 500) return `服务端异常（HTTP ${status}）：建议退避后重试`;
  return `未预期响应（HTTP ${status}）：请检查请求与线上验证文件状态`;
}

export function maskKey(key) {
  if (!key || key.length < 10) return '<invalid-key>';
  return `${key.slice(0, 4)}${'*'.repeat(key.length - 8)}${key.slice(-4)}`;
}

export function sha256Hex(input) {
  return crypto.createHash('sha256').update(input, 'utf8').digest('hex');
}

/**
 * 自动发现 public/{32-hex}.txt 并校验文件名、UTF-8 原文及构建产物一致性
 */
export function discoverIndexNowKey(projectRoot = PROJECT_ROOT) {
  const pubDir = path.join(projectRoot, 'public');
  if (!fs.existsSync(pubDir)) {
    throw new Error(`Missing public directory: ${pubDir}`);
  }
  const keyFiles = fs
    .readdirSync(pubDir)
    .filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name));

  if (keyFiles.length === 0) {
    throw new Error('No 32-char hex IndexNow key file (*.txt) found in public/.');
  }
  if (keyFiles.length > 1) {
    throw new Error(`Expected strictly 1 IndexNow key file in public/, found ${keyFiles.length}.`);
  }

  const fileName = keyFiles[0];
  const stem = fileName.replace(/\.txt$/i, '');
  if (!/^[a-f0-9]{32}$/.test(stem)) {
    throw new Error(`Key filename stem must be lowercase 32-char hex: ${maskKey(stem)}`);
  }

  const filePath = path.join(pubDir, fileName);
  const rawContent = fs.readFileSync(filePath, 'utf8');
  if (rawContent !== stem) {
    throw new Error(
      `IndexNow key file content mismatch or extra whitespace detected (expected exact 32 bytes matching filename stem).`
    );
  }

  const distFilePath = path.join(projectRoot, 'dist', fileName);
  const distPresent = fs.existsSync(distFilePath);
  const distMatches = distPresent ? fs.readFileSync(distFilePath, 'utf8') === rawContent : false;

  return {
    key: rawContent,
    maskedKey: maskKey(rawContent),
    maskedFilePath: `public/${maskKey(stem)}.txt`,
    keyFingerprintSha256: sha256Hex(rawContent),
    fileName,
    publicFilePath: filePath,
    distFilePath,
    distPresent,
    distMatches,
    keyLocation: `${SITE_ORIGIN}/${fileName}`,
    maskedKeyLocation: `${SITE_ORIGIN}/${maskKey(stem)}.txt`,
  };
}

/**
 * 对静态 HTML 提取「实质内容摘要」用于增量变更比对：
 * 保留 title、meta description、canonical、JSON-LD 及 <main> 正文，
 * 剥离 Vite 构建哈希样式表/脚本路径与页眉页脚模板噪声，避免仅修改 CSS 时误触全站文章重提。
 */
export function extractSubstantiveContentHash(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
  const description =
    html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i)?.[1]?.trim() || '';
  const canonical =
    html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]?.trim() || '';

  const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1].replace(/\s+/g, ' ').trim())
    .join('\n');

  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let bodyRegion = mainMatch ? mainMatch[1] : html;
  bodyRegion = bodyRegion
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/\/_astro\/[a-zA-Z0-9._-]+\.(?:css|js|mjs|woff2?|svg)/g, '/_astro/[asset]')
    .replace(/\sdata-astro-cid-[a-z0-9]+=""/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const payload = JSON.stringify({
    title,
    description,
    canonical,
    jsonLdBlocks,
    bodyRegion,
  });
  return sha256Hex(payload);
}

function resolveDistHtmlFile(distDir, urlObj) {
  let relPath = urlObj.pathname.replace(/^\/+/, '');
  if (!relPath) {
    return path.join(distDir, 'index.html');
  }
  const cleanRel = relPath.replace(/\/+$/, '');
  const asDir = path.join(distDir, cleanRel, 'index.html');
  if (fs.existsSync(asDir) && fs.statSync(asDir).isFile()) return asDir;
  const asFile = path.join(distDir, cleanRel);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile() && cleanRel.endsWith('.html')) {
    return asFile;
  }
  return null;
}

/**
 * 校验单条 URL 是否允许被 IndexNow 收录提交
 */
export function evaluateUrlEligibility(rawUrl, { distDir = DIST_DIR, origin = SITE_ORIGIN } = {}) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { eligible: false, reason: 'invalid_url' };
  }

  if (`${parsed.protocol}//${parsed.host}` !== origin) {
    return { eligible: false, reason: 'non_official_domain' };
  }
  if (parsed.search || parsed.hash) {
    return { eligible: false, reason: 'has_query_or_hash' };
  }

  for (const prefix of FORBIDDEN_URL_PREFIXES) {
    if (
      parsed.pathname === prefix ||
      parsed.pathname.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`)
    ) {
      return { eligible: false, reason: `excluded_prefix:${prefix}` };
    }
  }

  const htmlFile = resolveDistHtmlFile(distDir, parsed);
  if (!htmlFile) {
    return { eligible: false, reason: 'missing_in_dist_404' };
  }

  const html = fs.readFileSync(htmlFile, 'utf8');
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1]?.toLowerCase() || '';
  if (robots.includes('noindex') || !robots.includes('index')) {
    return { eligible: false, reason: 'noindex_meta' };
  }

  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]?.trim() || '';
  if (canonical !== rawUrl) {
    return { eligible: false, reason: 'non_canonical_url' };
  }

  return {
    eligible: true,
    url: rawUrl,
    pathname: parsed.pathname,
    htmlFile,
    contentHash: extractSubstantiveContentHash(html),
  };
}

/**
 * 从 dist/sitemap-index.xml（及关联的子 sitemap XML）读取 URL 并执行严格过滤
 */
export function collectEligibleUrlsFromDist({
  distDir = DIST_DIR,
  origin = SITE_ORIGIN,
} = {}) {
  const indexPath = path.join(distDir, 'sitemap-index.xml');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing built sitemap-index.xml at ${indexPath}. Run npm run build first.`);
  }

  const indexXml = fs.readFileSync(indexPath, 'utf8');
  const childSitemapLocs = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
  const rawSitemapUrls = [];

  for (const loc of childSitemapLocs) {
    let childName;
    try {
      const u = new URL(loc);
      childName = u.pathname.replace(/^\/+/, '');
    } catch {
      continue;
    }
    const childPath = path.join(distDir, childName);
    if (!fs.existsSync(childPath)) {
      throw new Error(`Referenced sitemap file missing in dist/: ${childName}`);
    }
    const childXml = fs.readFileSync(childPath, 'utf8');
    const urls = [...childXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
    rawSitemapUrls.push(...urls);
  }

  const eligiblePages = [];
  const filteredOut = [];
  const seen = new Set();

  for (const rawUrl of rawSitemapUrls) {
    if (seen.has(rawUrl)) {
      filteredOut.push({ url: rawUrl, reason: 'duplicate_in_sitemap' });
      continue;
    }
    seen.add(rawUrl);

    const check = evaluateUrlEligibility(rawUrl, { distDir, origin });
    if (check.eligible) {
      eligiblePages.push(check);
    } else {
      filteredOut.push({ url: rawUrl, reason: check.reason });
    }
  }

  return {
    sitemapFilesCount: childSitemapLocs.length,
    rawSitemapCount: rawSitemapUrls.length,
    eligiblePages,
    filteredOut,
  };
}

export function dedupeUrlList(items) {
  const map = new Map();
  const reasonPriority = {
    deleted: 4,
    modified: 3,
    added: 2,
    initial: 1,
    retry: 0,
  };
  for (const item of items) {
    const existing = map.get(item.url);
    if (!existing || (reasonPriority[item.reason] ?? 0) > (reasonPriority[existing.reason] ?? 0)) {
      map.set(item.url, item);
    }
  }
  return [...map.values()];
}

export function chunkUrlBatches(items, maxBatchSize = MAX_URLS_PER_BATCH) {
  const batches = [];
  for (let i = 0; i < items.length; i += maxBatchSize) {
    batches.push(items.slice(i, i + maxBatchSize));
  }
  return batches;
}

/**
 * 根据历史状态与当前构建产物规划增量队列（新增 / 实质改动 / 删除 / 跳过未变 / 到期重试）
 */
export function planIncrementalDiff({
  state,
  eligiblePages,
  forceAll = false,
  retryNow = false,
  nowIso = new Date().toISOString(),
}) {
  const trackedUrls = state?.trackedUrls || {};
  const priorPending = Array.isArray(state?.pendingQueue) ? state.pendingQueue : [];
  const eligibleMap = new Map(eligiblePages.map((p) => [p.url, p]));

  const added = [];
  const modified = [];
  const deleted = [];
  const initial = [];
  const retries = [];
  let unchangedSkippedCount = 0;

  for (const page of eligiblePages) {
    const prev = trackedUrls[page.url];
    if (!prev) {
      if (forceAll) {
        initial.push({ url: page.url, reason: 'initial', contentHash: page.contentHash, attempts: 0 });
      } else {
        added.push({ url: page.url, reason: 'added', contentHash: page.contentHash, attempts: 0 });
      }
    } else if (prev.contentHash !== page.contentHash) {
      modified.push({ url: page.url, reason: 'modified', contentHash: page.contentHash, attempts: 0 });
    } else if (forceAll) {
      initial.push({ url: page.url, reason: 'initial', contentHash: page.contentHash, attempts: 0 });
    } else {
      unchangedSkippedCount += 1;
    }
  }

  for (const oldUrl of Object.keys(trackedUrls)) {
    if (!eligibleMap.has(oldUrl)) {
      deleted.push({ url: oldUrl, reason: 'deleted', contentHash: null, attempts: 0 });
    }
  }

  const deferredRetries = [];
  const nowMs = Date.parse(nowIso);
  for (const qItem of priorPending) {
    // 若该 URL 刚被上面识别到最新改动/删除，会通过 dedupe 合并更高优先级；否则判断是否到期重试
    const nextAtMs = qItem.nextRetryAt ? Date.parse(qItem.nextRetryAt) : 0;
    if (retryNow || forceAll || !qItem.nextRetryAt || Number.isNaN(nextAtMs) || nextAtMs <= nowMs) {
      // 如果 URL 已不再存在且并非 deleted，转为 deleted 或保留其语义
      const currentPage = eligibleMap.get(qItem.url);
      retries.push({
        url: qItem.url,
        reason: currentPage ? (qItem.reason || 'retry') : 'deleted',
        contentHash: currentPage ? currentPage.contentHash : null,
        attempts: qItem.attempts || 0,
        lastError: qItem.lastError || null,
      });
    } else {
      deferredRetries.push(qItem);
    }
  }

  const combined = dedupeUrlList([...deleted, ...modified, ...added, ...initial, ...retries]);
  return {
    candidates: combined,
    deferredRetries,
    counts: {
      eligibleCount: eligiblePages.length,
      addedCount: added.length,
      modifiedCount: modified.length,
      deletedCount: deleted.length,
      initialCount: initial.length,
      retryCount: retries.length,
      deferredRetryCount: deferredRetries.length,
      unchangedSkippedCount,
      queuedTotalCount: combined.length,
    },
  };
}

export function computeNextRetryAt(attempts, nowMs = Date.now()) {
  const backoffMinutes = Math.min(24 * 60, 5 * 2 ** Math.max(0, attempts - 1));
  return new Date(nowMs + backoffMinutes * 60 * 1000).toISOString();
}

export async function verifyLiveKeyLocation(keyInfo, fetchImpl = fetch) {
  const checkedAt = new Date().toISOString();
  try {
    const res = await fetchImpl(keyInfo.keyLocation, {
      method: 'GET',
      headers: { Accept: 'text/plain' },
    });
    const text = res.ok ? (await res.text()).trim() : '';
    const verified = res.status === 200 && text === keyInfo.key;
    return {
      verified,
      status: verified ? 'verified_live' : 'pending_production_verification',
      httpStatus: res.status,
      checkedAt,
      error: verified ? null : `HTTP ${res.status} (live file not deployed or mismatched)`,
    };
  } catch (err) {
    return {
      verified: false,
      status: 'pending_production_verification',
      httpStatus: null,
      checkedAt,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function submitBatchToIndexNow({
  host = SITE_HOST,
  key,
  keyLocation,
  urlList,
  endpoint = INDEXNOW_ENDPOINT,
  fetchImpl = fetch,
}) {
  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  try {
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
    const bodyText = await res.text().catch(() => '');
    const accepted = res.status === 200 || res.status === 202;
    return {
      accepted,
      httpStatus: res.status,
      statusMeaning: interpretIndexNowStatus(res.status),
      acceptedCount: accepted ? urlList.length : 0,
      failedCount: accepted ? 0 : urlList.length,
      errorReason: accepted ? null : `${interpretIndexNowStatus(res.status)}${bodyText ? ` | body=${bodyText.slice(0, 160)}` : ''}`,
    };
  } catch (err) {
    return {
      accepted: false,
      httpStatus: null,
      statusMeaning: '网络请求失败（未连接 IndexNow 接口）',
      acceptedCount: 0,
      failedCount: urlList.length,
      errorReason: err instanceof Error ? err.message : String(err),
    };
  }
}

function loadState(statePath = STATE_PATH) {
  if (!fs.existsSync(statePath)) {
    return {
      schemaVersion: '1.0.0',
      host: SITE_HOST,
      origin: SITE_ORIGIN,
      endpoint: INDEXNOW_ENDPOINT,
      keyStatus: {},
      lastSuccessfulSubmitAt: null,
      lastRunAt: null,
      lastRunSummary: null,
      trackedUrls: {},
      deletedUrlsHistory: [],
      pendingQueue: [],
      submissionHistory: [],
    };
  }
  return JSON.parse(fs.readFileSync(statePath, 'utf8'));
}

function saveState(state, statePath = STATE_PATH) {
  state.submissionHistory = (state.submissionHistory || []).slice(-MAX_HISTORY_RECORDS);
  state.deletedUrlsHistory = (state.deletedUrlsHistory || []).slice(-100);
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

export async function runIndexNowSubmit({
  all = false,
  dryRun = false,
  force = false,
  retryNow = false,
  saveDryRunState = false,
  projectRoot = PROJECT_ROOT,
  distDir = DIST_DIR,
  statePath = STATE_PATH,
} = {}) {
  const keyInfo = discoverIndexNowKey(projectRoot);
  if (!keyInfo.distPresent || !keyInfo.distMatches) {
    throw new Error(
      `Built key file missing or stale in dist/ (${keyInfo.maskedKeyLocation}). Run npm run build first.`
    );
  }

  const state = loadState(statePath);
  const collection = collectEligibleUrlsFromDist({ distDir, origin: SITE_ORIGIN });
  const nowIso = new Date().toISOString();
  const plan = planIncrementalDiff({
    state,
    eligiblePages: collection.eligiblePages,
    forceAll: all,
    retryNow,
    nowIso,
  });

  const liveKeyCheck = await verifyLiveKeyLocation(keyInfo);
  state.keyStatus = {
    keyFilePattern: 'public/<32-hex>.txt',
    keyFingerprintSha256: keyInfo.keyFingerprintSha256,
    maskedKeyFile: keyInfo.maskedFilePath,
    liveVerification: liveKeyCheck.status,
    liveCheckedAt: liveKeyCheck.checkedAt,
    liveHttpStatus: liveKeyCheck.httpStatus,
  };
  state.lastRunAt = nowIso;
  state.lastRunSummary = {
    mode: all ? 'all' : 'incremental',
    dryRun,
    sitemapFilesCount: collection.sitemapFilesCount,
    rawSitemapCount: collection.rawSitemapCount,
    filteredOutCount: collection.filteredOut.length,
    ...plan.counts,
  };

  console.log('=== 2027科学上网 IndexNow 提交检查 ===');
  console.log(`Key 文件（脱敏）    : ${keyInfo.maskedFilePath} (SHA-256=${keyInfo.keyFingerprintSha256.slice(0, 16)}...)`);
  console.log(`线上 Key 验证状态   : ${liveKeyCheck.status} (HTTP ${liveKeyCheck.httpStatus ?? 'N/A'})`);
  console.log(`Sitemap 解析与过滤  : 原始 ${collection.rawSitemapCount} 条 -> 合格 ${collection.eligiblePages.length} 条 / 过滤 ${collection.filteredOut.length} 条`);
  console.log(
    `本次变更规划 (${all ? '全量' : '增量'}) : 待提交 ${plan.candidates.length} 条` +
      ` (新增 ${plan.counts.addedCount} / 改动 ${plan.counts.modifiedCount} / 删除 ${plan.counts.deletedCount} / 全量 ${plan.counts.initialCount} / 重试 ${plan.counts.retryCount} / 未变跳过 ${plan.counts.unchangedSkippedCount})`
  );

  if (plan.candidates.length === 0) {
    console.log('✅ 没有新增、实质修改或删除的 URL，无需向 IndexNow 发送请求。');
    if (!dryRun || saveDryRunState) saveState(state, statePath);
    return { status: 'no_changes', keyInfo, liveKeyCheck, collection, plan, batches: [] };
  }

  const batches = chunkUrlBatches(plan.candidates, MAX_URLS_PER_BATCH);

  if (dryRun) {
    console.log(`🧪 [DRY RUN] 共规划 ${batches.length} 批（每批上限 ${MAX_URLS_PER_BATCH}），未发起外部 POST。`);
    if (saveDryRunState) saveState(state, statePath);
    return { status: 'dry_run', keyInfo, liveKeyCheck, collection, plan, batches };
  }

  if (!liveKeyCheck.verified && !force) {
    state.pendingQueue = [
      ...plan.deferredRetries,
      ...plan.candidates.map((item) => ({
        url: item.url,
        reason: item.reason,
        contentHash: item.contentHash,
        attempts: item.attempts || 0,
        lastError: `keyLocation_not_verified_live (${liveKeyCheck.error || 'pending_production_verification'})`,
        nextRetryAt: null,
      })),
    ];
    saveState(state, statePath);
    console.log('⏸️ 线上验证文件尚不可访问（待生产环境验证）：已安全将待提交 URL 暂存于 pendingQueue，未提前浪费 API 请求。');
    console.log('   生产部署完成并确保 Key TXT 返回 HTTP 200 后，运行 `npm run indexnow:submit:all`（或测试阶段传 `--force`）。');
    return { status: 'pending_production_verification', keyInfo, liveKeyCheck, collection, plan, batches };
  }

  const batchResults = [];
  const remainingFailed = [...plan.deferredRetries];
  let stopEarlyDueToConfigError = false;

  for (let idx = 0; idx < batches.length; idx += 1) {
    const batchItems = batches[idx];
    const urlList = batchItems.map((i) => i.url);
    const batchId = `batch-${nowIso.replace(/[:.]/g, '-')}-${idx + 1}`;

    if (stopEarlyDueToConfigError) {
      for (const item of batchItems) {
        remainingFailed.push({
          ...item,
          lastError: 'skipped_after_prior_4xx_config_error',
          nextRetryAt: computeNextRetryAt((item.attempts || 0) + 1),
        });
      }
      continue;
    }

    const res = await submitBatchToIndexNow({
      host: SITE_HOST,
      key: keyInfo.key,
      keyLocation: keyInfo.keyLocation,
      urlList,
    });

    batchResults.push({ batchId, urlCount: urlList.length, ...res });
    state.submissionHistory.push({
      batchId,
      submittedAt: new Date().toISOString(),
      mode: all ? 'all' : 'incremental',
      urlCount: urlList.length,
      httpStatus: res.httpStatus,
      statusMeaning: res.statusMeaning,
      acceptedCount: res.acceptedCount,
      failedCount: res.failedCount,
      errorReason: res.errorReason,
      sampleUrls: urlList.slice(0, 5),
    });

    console.log(`  Batch ${idx + 1}/${batches.length} (${urlList.length} URLs): ${res.statusMeaning}`);

    if (res.accepted) {
      state.lastSuccessfulSubmitAt = new Date().toISOString();
      for (const item of batchItems) {
        if (item.reason === 'deleted') {
          delete state.trackedUrls[item.url];
          state.deletedUrlsHistory.push({
            url: item.url,
            notifiedAt: state.lastSuccessfulSubmitAt,
            httpStatus: res.httpStatus,
            batchId,
          });
        } else {
          state.trackedUrls[item.url] = {
            contentHash: item.contentHash,
            lastSubmittedAt: state.lastSuccessfulSubmitAt,
            lastStatusCode: res.httpStatus,
            batchId,
            reason: item.reason,
          };
        }
      }
    } else {
      const isConfigErr = res.httpStatus === 400 || res.httpStatus === 403 || res.httpStatus === 422;
      if (isConfigErr) stopEarlyDueToConfigError = true;
      for (const item of batchItems) {
        const nextAttempts = (item.attempts || 0) + 1;
        remainingFailed.push({
          url: item.url,
          reason: item.reason,
          contentHash: item.contentHash,
          attempts: nextAttempts,
          lastError: res.errorReason,
          nextRetryAt: computeNextRetryAt(nextAttempts),
        });
      }
    }
  }

  state.pendingQueue = remainingFailed;
  saveState(state, statePath);
  return { status: 'executed', keyInfo, liveKeyCheck, collection, plan, batches, batchResults };
}

async function cli() {
  const args = new Set(process.argv.slice(2));
  const result = await runIndexNowSubmit({
    all: args.has('--all'),
    dryRun: args.has('--dry-run'),
    force: args.has('--force'),
    retryNow: args.has('--retry-now'),
  });
  if (result.status === 'executed') {
    const anyFailed = (result.batchResults || []).some((b) => !b.accepted);
    if (anyFailed && !args.has('--allow-api-error')) {
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  cli().catch((err) => {
    console.error('❌ IndexNow 提交执行失败:', err.message);
    process.exit(1);
  });
}
