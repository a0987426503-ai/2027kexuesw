#!/usr/bin/env node
/**
 * 2027科学上网 — 构建产物 (dist/) 断链、旧优惠码清零与 SEO 合规自动核验脚本
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');

const OBSOLETE_PROMO_CODES = ['dly888', 'xs0077', 'sd88', 'ji8888', 'kkk333', 'sss1111'];

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function resolveInternalTarget(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || !clean.startsWith('/')) return null;
  if (clean === '/') return path.join(DIST_DIR, 'index.html');
  const trimmed = clean.replace(/^\/+/, '');
  const asFile = path.join(DIST_DIR, trimmed);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return asFile;
  const asDirIndex = path.join(DIST_DIR, trimmed, 'index.html');
  if (fs.existsSync(asDirIndex) && fs.statSync(asDirIndex).isFile()) return asDirIndex;
  return null;
}

function main() {
  const errors = [];
  const htmlFiles = walkHtml(DIST_DIR);
  const titleMap = new Map();
  const descMap = new Map();
  let internalLinksChecked = 0;

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    const html = fs.readFileSync(file, 'utf8');

    // 1. 严禁旧优惠码出现在公开 HTML
    for (const oldCode of OBSOLETE_PROMO_CODES) {
      if (new RegExp(`\\b${oldCode}\\b`, 'i').test(html)) {
        errors.push(`[Obsolete Promo] Found obsolete code "${oldCode}" in dist/${rel}`);
      }
    }

    // 2. Title / Description / Canonical / Robots 检查
    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
    const desc = html.match(/<meta name="description" content="([\s\S]*?)"/i)?.[1]?.trim() || '';
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1]?.trim() || '';
    const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1]?.trim() || '';

    if (!title) errors.push(`[SEO] Missing <title> in dist/${rel}`);
    if (!desc) errors.push(`[SEO] Missing meta description in dist/${rel}`);
    if (!canonical.startsWith('https://2027kexueshangwang.homes/')) {
      errors.push(`[SEO] Invalid canonical (${canonical}) in dist/${rel}`);
    }

    const isNoindexRoute = rel.startsWith('go/') || rel === 'providers/candidates/index.html';
    if (isNoindexRoute) {
      if (!robots.includes('noindex')) {
        errors.push(`[SEO] Expected noindex on dist/${rel}, got "${robots}"`);
      }
    } else {
      if (!robots.includes('index')) {
        errors.push(`[SEO] Expected indexable robots on dist/${rel}, got "${robots}"`);
      }
      if (titleMap.has(title)) {
        errors.push(`[SEO] Duplicate title "${title}" between ${titleMap.get(title)} and ${rel}`);
      }
      titleMap.set(title, rel);
      if (descMap.has(desc)) {
        errors.push(`[SEO] Duplicate description between ${descMap.get(desc)} and ${rel}`);
      }
      descMap.set(desc, rel);
    }

    // 3. JSON-LD 严禁 AggregateRating 虚构评分
    const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of jsonLdMatches) {
      if (m[1].includes('AggregateRating')) {
        errors.push(`[SEO] Forbidden AggregateRating found in dist/${rel}`);
      }
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`[SEO] Invalid JSON-LD in dist/${rel}: ${e.message}`);
      }
    }

    // 4. 站内断链全量扫描（剥离 script 块后再扫描真实 DOM 链接）
    const htmlNoScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    const hrefMatches = [...htmlNoScripts.matchAll(/href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of hrefMatches) {
      if (href.startsWith('/') && !href.startsWith('//')) {
        internalLinksChecked += 1;
        if (!resolveInternalTarget(href)) {
          errors.push(`[Broken Link] "${href}" in dist/${rel} does not resolve in dist/`);
        }
      }
    }
    // 5. 图片 alt 属性完整性检查
    const imgTags = [...htmlNoScripts.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const tag of imgTags) {
      const altMatch = tag.match(/\balt="([^"]*)"/i);
      if (!altMatch || !altMatch[1].trim()) {
        errors.push(`[Accessibility/SEO] Missing non-empty alt on <img> in dist/${rel}: ${tag.slice(0, 80)}`);
      }
    }
  }

  // 6. Sitemap 排除 /go/ 与 /providers/candidates/ 与内部 json 检查
  const sitemap0 = fs.readFileSync(path.join(DIST_DIR, 'sitemap-0.xml'), 'utf8');
  if (
    sitemap0.includes('/go/') ||
    sitemap0.includes('/providers/candidates/') ||
    sitemap0.includes('/seo-audit.json') ||
    sitemap0.includes('/tracking-schema.json')
  ) {
    errors.push('[Sitemap] Found excluded route in sitemap-0.xml');
  }

  // 7. 关键词蚕食检查与文章数量检查（读取 dist/seo-audit.json）
  const auditJson = JSON.parse(fs.readFileSync(path.join(DIST_DIR, 'seo-audit.json'), 'utf8'));
  if (auditJson.seoInfrastructure?.originalArticlesCount !== 20) {
    errors.push(`[Content] Expected 20 original articles, got ${auditJson.seoInfrastructure?.originalArticlesCount}`);
  }
  if (!auditJson.seoInfrastructure?.cannibalizationCheck?.valid) {
    errors.push(`[Cannibalization] Cannibalization check failed: ${JSON.stringify(auditJson.seoInfrastructure?.cannibalizationCheck)}`);
  }

  if (errors.length > 0) {
    console.error(`❌ SEO & Dist Audit FAILED (${errors.length} errors):`);
    for (const e of errors) console.error('  ✗', e);
    process.exit(1);
  }

  console.log(`✅ SEO & Dist Audit PASSED cleanly.`);
  console.log(`   HTML pages audited     : ${htmlFiles.length}`);
  console.log(`   Original articles      : ${auditJson.seoInfrastructure.originalArticlesCount}`);
  console.log(`   Unique indexable titles: ${titleMap.size}`);
  console.log(`   Internal links verified: ${internalLinksChecked} (0 broken)`);
  console.log('   Cannibalization check  : 0 duplicate primary keywords');
  console.log('   Obsolete promo codes   : 0 leaks');
  console.log('   Sitemap exclusions     : verified');
}

main();
