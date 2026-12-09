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

const ALLOWED_REMOTE_NAME = 'origin';
const ALLOWED_REMOTE_URL = 'https://github.com/a0987426503-ai/2027kexuesw.git';

function validateGitRemote(remoteOut) {
  const errs = [];
  if (!remoteOut) {
    errs.push(`Missing required Git remote "${ALLOWED_REMOTE_NAME}" -> ${ALLOWED_REMOTE_URL}`);
    return errs;
  }

  const lines = remoteOut.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  let originFetchCount = 0;
  let originPushCount = 0;

  for (const line of lines) {
    const match = line.match(/^(\S+)\s+(\S+)\s+\((fetch|push)\)$/);
    if (!match) {
      errs.push(`Unrecognized git remote line: "${line}"`);
      continue;
    }
    const [, name, url, kind] = match;
    if (name !== ALLOWED_REMOTE_NAME) {
      errs.push(`Disallowed Git remote "${name}" (${kind}: ${url}). Only "${ALLOWED_REMOTE_NAME}" is permitted.`);
      continue;
    }
    if (url !== ALLOWED_REMOTE_URL) {
      errs.push(`Invalid Git remote URL for "${name}" (${kind}): "${url}". Expected "${ALLOWED_REMOTE_URL}".`);
      continue;
    }
    if (kind === 'fetch') originFetchCount += 1;
    if (kind === 'push') originPushCount += 1;
  }

  if (originFetchCount !== 1 || originPushCount !== 1) {
    errs.push(
      `Expected exactly 1 fetch and 1 push URL for "${ALLOWED_REMOTE_NAME}" -> ${ALLOWED_REMOTE_URL}, got fetch=${originFetchCount}, push=${originPushCount}.`
    );
  }
  return errs;
}

function main() {
  const errors = [];

  // 1. Git remote 白名单隔离检查（仅允许唯一官方独立仓库的 fetch/push，严禁其他 remote 或篡改 push 地址）
  const remoteOut = execSync('git remote -v', { cwd: PROJECT_ROOT, encoding: 'utf8' }).trim();
  errors.push(...validateGitRemote(remoteOut));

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

  // 4. IndexNow Key 防泄漏检查（public/*.txt 原文严禁写入 src/、package.json 或 reports/）
  const pubDir = path.join(PROJECT_ROOT, 'public');
  if (fs.existsSync(pubDir)) {
    const keyFiles = fs.readdirSync(pubDir).filter((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
    for (const kf of keyFiles) {
      const rawKey = fs.readFileSync(path.join(pubDir, kf), 'utf8').trim();
      const leakScanFiles = [
        ...srcFiles,
        path.join(PROJECT_ROOT, 'package.json'),
        ...walkFiles(path.join(PROJECT_ROOT, 'reports')).filter((p) => !p.endsWith('.png')),
      ];
      for (const f of leakScanFiles) {
        if (fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes(rawKey)) {
          errors.push(`IndexNow API Key leaked in ${path.relative(PROJECT_ROOT, f)}`);
        }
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
  console.log(`   Git remote       : ${ALLOWED_REMOTE_NAME} -> ${ALLOWED_REMOTE_URL} (fetch & push verified)`);
  console.log('   Cloudflare _headers verified.');
}

main();
