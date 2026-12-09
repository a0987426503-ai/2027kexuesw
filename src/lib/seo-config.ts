import type { PageSeoMeta } from '@/types/seo';

export const SITE_CONFIG = {
  siteName: '2027科学上网',
  siteEnglishLabel: '2027kexueshangwang.homes',
  domain: '2027kexueshangwang.homes',
  origin: 'https://2027kexueshangwang.homes',
  language: 'zh-CN',
  locale: 'zh_CN',
  defaultTitleSuffix: '｜2027科学上网',
  defaultDescription:
    '2027科学上网是独立网络技术与机场选型工程手册，聚焦 Google/Bing 高意图选型决策、20家品牌 57条套餐单GB精算、协议边界与客户端故障排查，动态体验与解锁参数处于持续核验中。',
  defaultOgImagePath: '/assets/logo-lockup.svg',
  disallowCrawlPrefixes: ['/go/', '/seo-audit.json'],
} as const;

export function resolveCanonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = clean === '/' || clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return new URL(normalized, SITE_CONFIG.origin).toString();
}

export function formatPageTitle(rawTitle: string): string {
  const trimmed = rawTitle.trim();
  if (trimmed.includes(SITE_CONFIG.siteName)) return trimmed;
  return `${trimmed}${SITE_CONFIG.defaultTitleSuffix}`;
}

export function buildMetaSnapshot(meta: PageSeoMeta) {
  return {
    title: formatPageTitle(meta.title),
    description: meta.description.trim() || SITE_CONFIG.defaultDescription,
    canonical: resolveCanonicalUrl(meta.canonicalPath),
    robots: meta.robots || 'index, follow',
    ogType: meta.ogType || 'website',
    lifecycle: meta.lifecycle,
  };
}
