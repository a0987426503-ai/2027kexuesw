import { affLinks } from '@/lib/data-store';

export interface AffAllowlistEntry {
  targetId: string;
  brandName: string;
  allowedOrigin: string;
  affiliateUrl: string;
  isCandidate: boolean;
}

const OFFICIAL_ENTRIES: AffAllowlistEntry[] = affLinks.officialBrandsAff.map((entry) => ({
  targetId: entry.brandId,
  brandName: entry.brandName,
  allowedOrigin: new URL(entry.affiliateUrl).origin,
  affiliateUrl: entry.affiliateUrl,
  isCandidate: false,
}));

const CANDIDATE_ENTRIES: AffAllowlistEntry[] = affLinks.candidateBrandsAff.map((cand) => ({
  targetId: cand.candidateId,
  brandName: cand.brandName,
  allowedOrigin: new URL(cand.affiliateUrl).origin,
  affiliateUrl: cand.affiliateUrl,
  isCandidate: true,
}));

export const AFF_REDIRECT_ALLOWLIST: AffAllowlistEntry[] = [
  ...OFFICIAL_ENTRIES,
  ...CANDIDATE_ENTRIES,
];

const allowlistById = new Map<string, AffAllowlistEntry>(
  AFF_REDIRECT_ALLOWLIST.map((e) => [e.targetId, e])
);

/**
 * 严格白名单与防开放重定向校验：
 * 1. 目标 ID 必须存在于正式 20 家或候选 3 家静态白名单中；
 * 2. 目标 URL 必须为 https: 协议且域名与白名单完全匹配；
 * 3. 绝不读取任何 URL 查询参数动态拼接跳转目标。
 */
export function assertSafeAffTarget(targetId: string, candidateUrl: string): string {
  const entry = allowlistById.get(targetId);
  if (!entry) {
    throw new Error(`[AFF Guard] Target ID "${targetId}" is not in /go/ static allowlist.`);
  }
  const parsed = new URL(candidateUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error(`[AFF Guard] Non-HTTPS protocol blocked for "${targetId}": ${candidateUrl}`);
  }
  if (parsed.origin !== entry.allowedOrigin || candidateUrl !== entry.affiliateUrl) {
    throw new Error(`[AFF Guard] Origin/URL mismatch against allowlist for "${targetId}".`);
  }
  return entry.affiliateUrl;
}
