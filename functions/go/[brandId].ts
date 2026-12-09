import affLinks from '../../src/data/aff-links.json';

interface AffAllowlistEntry {
  targetId: string;
  allowedOrigin: string;
  affiliateUrl: string;
}

interface PagesContext {
  request: Request;
  params: Record<string, string | string[] | undefined>;
}

const ALLOWLIST_MAP = new Map<string, AffAllowlistEntry>([
  ...affLinks.officialBrandsAff.map((entry) => [
    entry.brandId,
    {
      targetId: entry.brandId,
      allowedOrigin: new URL(entry.affiliateUrl).origin,
      affiliateUrl: entry.affiliateUrl,
    },
  ]),
  ...affLinks.candidateBrandsAff.map((cand) => [
    cand.candidateId,
    {
      targetId: cand.candidateId,
      allowedOrigin: new URL(cand.affiliateUrl).origin,
      affiliateUrl: cand.affiliateUrl,
    },
  ]),
] as Array<[string, AffAllowlistEntry]>);

function resolveSafeTarget(rawId: string | string[] | undefined): string | null {
  const normalized = Array.isArray(rawId) ? rawId[0] : rawId;
  const targetId = (normalized ?? '').trim().replace(/\/+$/, '');
  if (!targetId) return null;

  const entry = ALLOWLIST_MAP.get(targetId);
  if (!entry) return null;

  const parsed = new URL(entry.affiliateUrl);
  if (parsed.protocol !== 'https:' || parsed.origin !== entry.allowedOrigin) {
    return null;
  }
  return entry.affiliateUrl;
}

const SECURITY_HEADERS: Record<string, string> = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
};

/**
 * Cloudflare Pages Function: /go/[brandId] 与 /go/[brandId]/
 * 严格依据静态白名单执行真实 HTTP 302 跳转，绝不读取外部查询参数以免疫开放重定向。
 */
export const onRequestGet = async (context: PagesContext): Promise<Response> => {
  const safeLocation = resolveSafeTarget(context.params.brandId);
  if (!safeLocation) {
    return new Response('Unknown or disallowed redirect target.', {
      status: 404,
      headers: {
        ...SECURITY_HEADERS,
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      ...SECURITY_HEADERS,
      Location: safeLocation,
    },
  });
};

export const onRequestHead = async (context: PagesContext): Promise<Response> => {
  return onRequestGet(context);
};
