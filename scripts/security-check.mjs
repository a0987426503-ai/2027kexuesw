#!/usr/bin/env node
/**
 * 2027科学上网 — 基础安全与工程隔离检查脚本
 */

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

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

function main() {
  const errors = [];

  // 1. Git remote 隔离检查（不允许误连环球梯或任何第三方远程仓库）
  const remoteOut = execSync('git remote -v', { cwd: PROJECT_ROOT, encoding: 'utf8' }).trim();
  if (remoteOut !== '') {
    errors.push(`Expected empty git remote during isolated setup, found: ${remoteOut}`);
  }

  // 2. src/ 内严禁出现外部本地绝对路径或参考项目域名污染
  const srcFiles = walkFiles(path.join(PROJECT_ROOT, 'src'));
  const forbiddenPatterns = [
    /D:\\公司赞助/i,
    /C:\\Users\\Administrator/i,
    /huanqiutigw\.com/i,
    /2027tizishangwang\.blog/i,
    /2027jichangsys\.blog/i,
    /--gt-/,
    /\.gt-/,
  ];

  for (const file of srcFiles) {
    const text = fs.readFileSync(file, 'utf8');
    for (const pat of forbiddenPatterns) {
      if (pat.test(text)) {
        errors.push(`Forbidden reference pattern ${pat} found in ${path.relative(PROJECT_ROOT, file)}`);
      }
    }
  }

  // 3. public/_headers 安全头检查
  const headersPath = path.join(PROJECT_ROOT, 'public', '_headers');
  if (!fs.existsSync(headersPath)) {
    errors.push('Missing Cloudflare Pages public/_headers');
  } else {
    const h = fs.readFileSync(headersPath, 'utf8');
    for (const reqHeader of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: SAMEORIGIN', 'X-Robots-Tag: noindex, nofollow']) {
      if (!h.includes(reqHeader)) {
        errors.push(`Missing required security/robots header in public/_headers: ${reqHeader}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('❌ Security & Isolation Check FAILED:');
    for (const e of errors) console.error('  ✗', e);
    process.exit(1);
  }

  console.log('✅ Security & Isolation Check PASSED cleanly.');
  console.log(`   Scanned src files: ${srcFiles.length}`);
  console.log('   Git remote       : (empty / isolated)');
  console.log('   Cloudflare _headers verified.');
}

main();
