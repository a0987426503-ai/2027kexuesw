import { CLIENT_ARTICLES } from '@/data/articles/clients';
import { GUIDE_ARTICLES } from '@/data/articles/guides';
import { PROTOCOL_ARTICLES } from '@/data/articles/protocols';
import { SECURITY_ARTICLES } from '@/data/articles/security';
import { TROUBLESHOOTING_ARTICLES } from '@/data/articles/troubleshooting';
import type { ArticleEntry, ArticleHub } from '@/types/articles';

export const ALL_ARTICLES: ArticleEntry[] = [
  ...GUIDE_ARTICLES,
  ...PROTOCOL_ARTICLES,
  ...CLIENT_ARTICLES,
  ...SECURITY_ARTICLES,
  ...TROUBLESHOOTING_ARTICLES,
];

export const HUB_METADATA: Record<
  ArticleHub,
  { label: string; kicker: string; description: string; primaryKeyword: string }
> = {
  guides: {
    label: '选型与成本精算专题',
    kicker: 'COST & SELECTION GUIDES',
    description:
      '基于 20 家正式品牌与 57 条真实套餐的计费拆解、年付整年总量避坑、不限时买断分析、双线容灾与 7 天试线实务指南。',
    primaryKeyword: '科学上网一个月多少钱合理',
  },
  protocols: {
    label: '网络协议与专线边界',
    kicker: 'PROTOCOLS & ROUTING BOUNDARIES',
    description:
      '深度比较 VLESS Reality、Hysteria 2、Trojan 与 AnyTLS，拆解 IEPL/IPLC 专线核验边界及 AI 出口 IP 纯净度风控逻辑。',
    primaryKeyword: 'Trojan协议和VLESS哪个更稳定省电',
  },
  clients: {
    label: '客户端选型与安全校验',
    kicker: 'CLIENTS & SHA256 HANDBOOK',
    description:
      '2027 全平台客户端活跃维护状态表、SHA256 防篡改校验、Clash Verge Rev/FlClash/Shadowrocket/sing-box 与 Cursor/CLI 代理配置。',
    primaryKeyword: '2027全平台科学上网客户端活跃状态对照表',
  },
  security: {
    label: '网络安全与防钓鱼专栏',
    kicker: 'SECURITY & PRIVACY AUDIT',
    description:
      'DNS/WebRTC/IPv6 泄漏排查修复、Strict Route 配置、第三方在线订阅转换 Token 风险与防钓鱼识别清单。',
    primaryKeyword: '如何检测科学上网是否存在DNS泄漏和WebRTC泄漏',
  },
  troubleshooting: {
    label: '故障排查与应急自救',
    kicker: 'FIELD TROUBLESHOOTING TREE',
    description:
      '订阅 403/节点全红 Timeout 校时排查、TUN MTU 1500 与系统代理断网急救、晚高峰跨网拥塞优化实操。',
    primaryKeyword: '机场订阅更新失败报错403或超时怎么排查',
  },
};

const bySlug = new Map<string, ArticleEntry>(ALL_ARTICLES.map((a) => [a.slug, a]));

export function getHubMeta(hub: ArticleHub) {
  return HUB_METADATA[hub];
}

export function getArticlesByHub(hub: ArticleHub): ArticleEntry[] {
  return ALL_ARTICLES.filter((a) => a.hub === hub);
}

export function getArticleBySlug(slug: string): ArticleEntry | undefined {
  return bySlug.get(slug);
}

export function getRelatedArticles(article: ArticleEntry): ArticleEntry[] {
  const out: ArticleEntry[] = [];
  for (const slug of article.relatedSlugs) {
    const found = bySlug.get(slug);
    if (found && found.slug !== article.slug) out.push(found);
  }
  return out.slice(0, 4);
}

export function checkArticleCannibalization(): {
  valid: boolean;
  totalArticles: number;
  duplicatePrimaryKeywords: string[];
  duplicateSlugs: string[];
  missingRelatedSlugs: string[];
} {
  const kwSeen = new Set<string>();
  const slugSeen = new Set<string>();
  const duplicatePrimaryKeywords: string[] = [];
  const duplicateSlugs: string[] = [];
  const missingRelatedSlugs: string[] = [];

  for (const a of ALL_ARTICLES) {
    if (kwSeen.has(a.primaryKeyword)) duplicatePrimaryKeywords.push(a.primaryKeyword);
    kwSeen.add(a.primaryKeyword);
    if (slugSeen.has(a.slug)) duplicateSlugs.push(a.slug);
    slugSeen.add(a.slug);
    for (const rel of a.relatedSlugs) {
      if (!bySlug.has(rel)) missingRelatedSlugs.push(`${a.slug} -> ${rel}`);
    }
  }

  return {
    valid:
      duplicatePrimaryKeywords.length === 0 &&
      duplicateSlugs.length === 0 &&
      missingRelatedSlugs.length === 0,
    totalArticles: ALL_ARTICLES.length,
    duplicatePrimaryKeywords,
    duplicateSlugs,
    missingRelatedSlugs,
  };
}
