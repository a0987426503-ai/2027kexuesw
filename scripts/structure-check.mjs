#!/usr/bin/env node
/**
 * 2027科学上网 — 独立项目结构与 TASK 03 核心产物完整性检查
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const providers = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'data', 'providers.json'), 'utf8'));
const aff = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'data', 'aff-links.json'), 'utf8'));

const REQUIRED_FILES = [
  'PROJECT_RULES.md',
  'package.json',
  'astro.config.mjs',
  'tsconfig.json',
  'public/_headers',
  'public/_routes.json',
  'functions/_middleware.ts',
  'functions/go/[brandId].ts',
  'functions/go/index.ts',
  'src/lib/data-store.ts',
  'src/lib/provider-copy.ts',
  'src/lib/keyword-map.ts',
  'src/lib/seo-config.ts',
  'src/lib/jsonld.ts',
  'src/pages/index.astro',
  'src/pages/providers/index.astro',
  'src/pages/providers/[brandId].astro',
  'src/pages/providers/candidates.astro',
  'src/pages/compare.astro',
  'src/pages/calculator.astro',
  'src/pages/deals.astro',
  'src/pages/about.astro',
  'src/pages/methodology.astro',
  'src/lib/aff-guard.ts',
  'src/data/indexnow-state.json',
  'scripts/indexnow-submit.mjs',
  'scripts/indexnow-verify.mjs',
  'src/pages/articles/index.astro',
  'src/pages/guides/index.astro',
  'src/pages/guides/[slug].astro',
  'src/pages/protocols/index.astro',
  'src/pages/protocols/[slug].astro',
  'src/pages/clients/index.astro',
  'src/pages/clients/[slug].astro',
  'src/pages/security/index.astro',
  'src/pages/security/[slug].astro',
  'src/pages/troubleshooting/index.astro',
  'src/pages/troubleshooting/[slug].astro',
  'src/pages/go/[brandId].astro',
  'dist/index.html',
  'dist/about/index.html',
  'dist/methodology/index.html',
  'dist/articles/index.html',
  'dist/guides/index.html',
  'dist/protocols/index.html',
  'dist/clients/index.html',
  'dist/security/index.html',
  'dist/troubleshooting/index.html',
  'dist/providers/index.html',
  'dist/providers/candidates/index.html',
  'dist/compare/index.html',
  'dist/calculator/index.html',
  'dist/deals/index.html',
  'dist/robots.txt',
  'dist/seo-audit.json',
  'dist/tracking-schema.json',
  'dist/sitemap-index.xml',
  ...providers.map((p) => `dist/providers/${p.id}/index.html`),
  ...aff.officialBrandsAff.map((a) => `dist/go/${a.brandId}/index.html`),
  ...aff.candidateBrandsAff.map((c) => `dist/go/${c.candidateId}/index.html`),
];

function main() {
  const missing = REQUIRED_FILES.filter((rel) => !fs.existsSync(path.join(PROJECT_ROOT, rel)));
  if (missing.length > 0) {
    console.error('❌ Project Structure Check FAILED. Missing:');
    for (const m of missing) console.error('  ✗', m);
    process.exit(1);
  }
  console.log(`✅ Project Structure Check PASSED (${REQUIRED_FILES.length}/${REQUIRED_FILES.length} required artifacts verified).`);
}

main();
