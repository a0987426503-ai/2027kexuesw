import { SITE_CONFIG, resolveCanonicalUrl } from '@/lib/seo-config';
import { formatVerificationLabel } from '@/lib/provider-copy';
import type { PlanRecord, ProviderRecord } from '@/types/data';
import type { BreadcrumbItem, ContentLifecycleMeta, FaqEntry } from '@/types/seo';

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.origin}/#website`,
    name: SITE_CONFIG.siteName,
    alternateName: SITE_CONFIG.domain,
    url: `${SITE_CONFIG.origin}/`,
    inLanguage: SITE_CONFIG.language,
    description: SITE_CONFIG.defaultDescription,
  };
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.origin}/#organization`,
    name: SITE_CONFIG.siteName,
    url: `${SITE_CONFIG.origin}/`,
    logo: {
      '@type': 'ImageObject',
      url: resolveCanonicalUrl('/assets/logo-mark.svg'),
    },
  };
}

export function buildWebPageSchema(params: {
  title: string;
  description: string;
  path: string;
  pageType?: 'WebPage' | 'CollectionPage';
  dateModified?: string;
}): Record<string, unknown> {
  return {
    '@type': params.pageType || 'WebPage',
    name: params.title,
    description: params.description,
    url: resolveCanonicalUrl(params.path),
    inLanguage: SITE_CONFIG.language,
    isPartOf: { '@id': `${SITE_CONFIG.origin}/#website` },
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  };
}

export function buildWebApplicationSchema(params: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    '@type': 'WebApplication',
    name: params.name,
    description: params.description,
    url: resolveCanonicalUrl(params.path),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: resolveCanonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(entries: FaqEntry[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer,
      },
    })),
  };
}

export function buildItemListSchema(params: {
  name: string;
  items: Array<{ name: string; path: string }>;
}): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    name: params.name,
    numberOfItems: params.items.length,
    itemListElement: params.items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      url: resolveCanonicalUrl(it.path),
    })),
  };
}

/**
 * 为品牌详情页构建诚实的 Product Schema（不含任何虚构评分 AggregateRating/Review；
 * 对于官网实时动态定价且无静态套餐的 shanyue，不虚构 0 元 Offer）。
 */
export function buildProviderProductSchema(params: {
  provider: ProviderRecord;
  plans: PlanRecord[];
  description: string;
}): Record<string, unknown> {
  const { provider, plans, description } = params;
  const pageUrl = resolveCanonicalUrl(`/providers/${provider.id}/`);

  const base: Record<string, unknown> = {
    '@type': 'Product',
    name: `${provider.name}（跨境网络代理订阅服务）`,
    description,
    url: pageUrl,
    sku: provider.id,
    brand: {
      '@type': 'Brand',
      name: provider.name,
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: '标称线路架构', value: provider.lineTypeRaw },
      { '@type': 'PropertyValue', name: '支持协议', value: provider.protocols.join(', ') },
      { '@type': 'PropertyValue', name: '实测状态', value: formatVerificationLabel(provider.verification.speedTest) },
    ],
  };

  if (plans.length > 0) {
    const prices = plans.map((p) => p.price);
    base.offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'CNY',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: plans.length,
      url: pageUrl,
    };
  }

  return base;
}

export function buildDatasetSchema(params: {
  name: string;
  description: string;
  path: string;
  dateModified: string;
}): Record<string, unknown> {
  return {
    '@type': 'Dataset',
    name: params.name,
    description: params.description,
    url: resolveCanonicalUrl(params.path),
    dateModified: params.dateModified,
    creator: {
      '@id': `${SITE_CONFIG.origin}/#organization`,
    },
    isAccessibleForFree: true,
  };
}

export function buildTechArticleSchema(params: {
  title: string;
  description: string;
  path: string;
  lifecycle: ContentLifecycleMeta;
}): Record<string, unknown> {
  return {
    '@type': 'TechArticle',
    headline: params.title,
    description: params.description,
    url: resolveCanonicalUrl(params.path),
    datePublished: params.lifecycle.publishedAt,
    dateModified: params.lifecycle.updatedAt,
    inLanguage: SITE_CONFIG.language,
    publisher: {
      '@id': `${SITE_CONFIG.origin}/#organization`,
    },
  };
}

export function wrapJsonLdGraph(nodes: Record<string, unknown>[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes,
  });
}
